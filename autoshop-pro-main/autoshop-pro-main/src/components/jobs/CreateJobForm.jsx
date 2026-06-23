import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function CreateJobForm({ customers, vehicles, onComplete, existingJob }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedCustomerId, setSelectedCustomerId] = useState(existingJob?.customer_id || "");
  const [formData, setFormData] = useState(existingJob || {
    job_number: `JOB-${Date.now()}`,
    customer_id: "",
    vehicle_id: "",
    service_date: new Date().toISOString().split('T')[0],
    mileage_at_service: "",
    services_performed: [{ description: "", labor_hours: 1, labor_rate: 75, labor_cost: 75 }],
    parts_used: [{ part_name: "", part_number: "", quantity: 1, unit_price: 0, total_price: 0 }],
    tax_rate: 0,
    notes: ""
  });

  useEffect(() => {
    if (existingJob) {
      setFormData(existingJob);
      setSelectedCustomerId(existingJob.customer_id);
    }
  }, [existingJob]);

  const customerVehicles = vehicles.filter(v => v.customer_id === selectedCustomerId);

  const saveJobMutation = useMutation({
    mutationFn: async (data) => {
      const subtotal = calculateSubtotal();
      const tax_amount = subtotal * data.tax_rate;
      const total_amount = subtotal + tax_amount;
      
      const jobData = {
        ...data,
        subtotal,
        tax_amount,
        total_amount
      };

      if (existingJob) {
        return base44.entities.ServiceJob.update(existingJob.id, jobData);
      } else {
        return base44.entities.ServiceJob.create(jobData);
      }
    },
    onSuccess: (updatedJob) => {
      queryClient.invalidateQueries({ queryKey: ['serviceJobs'] });
      queryClient.invalidateQueries({ queryKey: ['serviceJob'] });
      if (existingJob) {
        navigate(createPageUrl(`Invoice?jobId=${existingJob.id}`));
      } else {
        navigate(createPageUrl(`Invoice?jobId=${updatedJob.id}`));
      }
      onComplete();
    },
  });

  const calculateSubtotal = () => {
    const servicesTotal = formData.services_performed.reduce((sum, s) => sum + (s.labor_cost || 0), 0);
    const partsTotal = formData.parts_used.reduce((sum, p) => sum + (p.total_price || 0), 0);
    return servicesTotal + partsTotal;
  };

  const addService = () => {
    setFormData({
      ...formData,
      services_performed: [...formData.services_performed, { description: "", labor_hours: 1, labor_rate: 75, labor_cost: 75 }]
    });
  };

  const removeService = (index) => {
    setFormData({
      ...formData,
      services_performed: formData.services_performed.filter((_, i) => i !== index)
    });
  };

  const updateService = (index, field, value) => {
    const updated = [...formData.services_performed];
    updated[index] = { ...updated[index], [field]: value };
    if (field === 'labor_hours' || field === 'labor_rate') {
      updated[index].labor_cost = (updated[index].labor_hours || 0) * (updated[index].labor_rate || 0);
    }
    setFormData({ ...formData, services_performed: updated });
  };

  const addPart = () => {
    setFormData({
      ...formData,
      parts_used: [...formData.parts_used, { part_name: "", part_number: "", quantity: 1, unit_price: 0, total_price: 0 }]
    });
  };

  const removePart = (index) => {
    setFormData({
      ...formData,
      parts_used: formData.parts_used.filter((_, i) => i !== index)
    });
  };

  const updatePart = (index, field, value) => {
    const updated = [...formData.parts_used];
    updated[index] = { ...updated[index], [field]: value };
    if (field === 'quantity' || field === 'unit_price') {
      updated[index].total_price = (updated[index].quantity || 0) * (updated[index].unit_price || 0);
    }
    setFormData({ ...formData, parts_used: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveJobMutation.mutate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-slate-900">
          {existingJob ? 'Edit Service Job' : 'New Service Job'}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label>Job Number</Label>
          <Input value={formData.job_number} disabled className="bg-slate-50" />
        </div>
        <div>
          <Label>Service Date *</Label>
          <Input
            type="date"
            value={formData.service_date}
            onChange={(e) => setFormData({ ...formData, service_date: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Mileage at Service</Label>
          <Input
            type="number"
            value={formData.mileage_at_service}
            onChange={(e) => setFormData({ ...formData, mileage_at_service: parseInt(e.target.value) || 0 })}
            placeholder="50000"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Customer *</Label>
          <Select
            value={formData.customer_id}
            onValueChange={(value) => {
              setFormData({ ...formData, customer_id: value, vehicle_id: "" });
              setSelectedCustomerId(value);
            }}
            required
          >
            <SelectTrigger>
              <SelectValue placeholder="Select customer" />
            </SelectTrigger>
            <SelectContent>
              {customers.map((c) => (
                <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Vehicle *</Label>
          <Select
            value={formData.vehicle_id}
            onValueChange={(value) => setFormData({ ...formData, vehicle_id: value })}
            disabled={!selectedCustomerId}
            required
          >
            <SelectTrigger>
              <SelectValue placeholder="Select vehicle" />
            </SelectTrigger>
            <SelectContent>
              {customerVehicles.map((v) => (
                <SelectItem key={v.id} value={v.id}>
                  {v.year} {v.make} {v.model}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <Label className="text-base font-bold">Services Performed</Label>
          <Button type="button" size="sm" onClick={addService} variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Add Service
          </Button>
        </div>
        <div className="space-y-3">
          {formData.services_performed.map((service, idx) => (
            <div key={idx} className="flex gap-2 items-start p-3 bg-slate-50 rounded-lg">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-2">
                <Input
                  placeholder="Service description"
                  value={service.description}
                  onChange={(e) => updateService(idx, 'description', e.target.value)}
                  className="md:col-span-2"
                />
                <Input
                  type="number"
                  placeholder="Hours"
                  value={service.labor_hours}
                  onChange={(e) => updateService(idx, 'labor_hours', parseFloat(e.target.value) || 0)}
                  step="0.5"
                />
                <Input
                  type="number"
                  placeholder="Rate"
                  value={service.labor_rate}
                  onChange={(e) => updateService(idx, 'labor_rate', parseFloat(e.target.value) || 0)}
                  step="0.01"
                />
              </div>
              <div className="text-right min-w-[80px]">
                <p className="text-sm text-slate-500">Total</p>
                <p className="font-bold">${(service.labor_cost || 0).toFixed(2)}</p>
              </div>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                onClick={() => removeService(idx)}
                className="text-red-500"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <Label className="text-base font-bold">Parts Used</Label>
          <Button type="button" size="sm" onClick={addPart} variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Add Part
          </Button>
        </div>
        <div className="space-y-3">
          {formData.parts_used.map((part, idx) => (
            <div key={idx} className="flex gap-2 items-start p-3 bg-slate-50 rounded-lg">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-2">
                <Input
                  placeholder="Part name"
                  value={part.part_name}
                  onChange={(e) => updatePart(idx, 'part_name', e.target.value)}
                />
                <Input
                  placeholder="Part #"
                  value={part.part_number}
                  onChange={(e) => updatePart(idx, 'part_number', e.target.value)}
                />
                <Input
                  type="number"
                  placeholder="Qty"
                  value={part.quantity}
                  onChange={(e) => updatePart(idx, 'quantity', parseFloat(e.target.value) || 0)}
                />
                <Input
                  type="number"
                  placeholder="Price"
                  value={part.unit_price}
                  onChange={(e) => updatePart(idx, 'unit_price', parseFloat(e.target.value) || 0)}
                  step="0.01"
                />
              </div>
              <div className="text-right min-w-[80px]">
                <p className="text-sm text-slate-500">Total</p>
                <p className="font-bold">${(part.total_price || 0).toFixed(2)}</p>
              </div>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                onClick={() => removePart(idx)}
                className="text-red-500"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label>Notes</Label>
        <Textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Any additional notes about this service..."
          rows={3}
        />
      </div>

      <div className="bg-slate-50 p-4 rounded-lg">
        <div className="space-y-3">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal:</span>
            <span className="font-semibold">${calculateSubtotal().toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Label htmlFor="tax_rate" className="text-slate-600">Tax Rate (%):</Label>
              <Input
                id="tax_rate"
                type="number"
                value={formData.tax_rate * 100}
                onChange={(e) => setFormData({ ...formData, tax_rate: parseFloat(e.target.value) / 100 || 0 })}
                step="0.1"
                min="0"
                placeholder="0"
                className="mt-1"
              />
            </div>
            <div className="flex-1 text-right pt-6">
              <span className="text-slate-600">Tax Amount:</span>
              <div className="font-semibold text-slate-900">${(calculateSubtotal() * formData.tax_rate).toFixed(2)}</div>
            </div>
          </div>
          <div className="flex justify-between text-xl font-bold text-slate-900 pt-3 border-t border-slate-300">
            <span>Total:</span>
            <span>${(calculateSubtotal() * (1 + formData.tax_rate)).toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onComplete}>
          Cancel
        </Button>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          {existingJob ? 'Update Service Job' : 'Create Service Job'}
        </Button>
      </div>
    </form>
  );
}