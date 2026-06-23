import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2 } from "lucide-react";

export default function SuspensionSetupForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    setup_name: "",
    setup_date: new Date().toISOString().split('T')[0],
    fork_compression_clickers: 0,
    fork_rebound_clickers: 0,
    fork_oil_level: "",
    fork_oil_weight: "",
    fork_compression_shim_stack: [],
    fork_rebound_shim_stack: [],
    shock_low_speed_compression: 0,
    shock_high_speed_compression: 0,
    shock_rebound: 0,
    shock_compression_shim_stack: [],
    shock_rebound_shim_stack: [],
    fork_spring_rate: "",
    shock_spring_rate: "",
    front_sag: "",
    rear_sag: "",
    rider_weight: "",
    notes: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const addShim = (type) => {
    setFormData({
      ...formData,
      [type]: [...formData[type], { valve_name: "", shim_spec: "" }]
    });
  };

  const removeShim = (type, index) => {
    setFormData({
      ...formData,
      [type]: formData[type].filter((_, i) => i !== index)
    });
  };

  const updateShim = (type, index, field, value) => {
    const updated = [...formData[type]];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, [type]: updated });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Setup Name *</Label>
          <Input
            value={formData.setup_name}
            onChange={(e) => setFormData({ ...formData, setup_name: e.target.value })}
            placeholder="Track Setup, Street Setup, etc."
            required
          />
        </div>
        <div>
          <Label>Date *</Label>
          <Input
            type="date"
            value={formData.setup_date}
            onChange={(e) => setFormData({ ...formData, setup_date: e.target.value })}
            required
          />
        </div>
      </div>

      <Tabs defaultValue="fork" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="fork">Front Fork</TabsTrigger>
          <TabsTrigger value="shock">Rear Shock</TabsTrigger>
          <TabsTrigger value="additional">Additional</TabsTrigger>
        </TabsList>

        <TabsContent value="fork" className="space-y-4">
          <h3 className="font-bold text-lg mt-4">Fork Settings</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <Label>Compression Clickers (out)</Label>
              <Input
                type="number"
                value={formData.fork_compression_clickers}
                onChange={(e) => setFormData({ ...formData, fork_compression_clickers: parseFloat(e.target.value) })}
                step="0.5"
              />
            </div>
            <div>
              <Label>Rebound Clickers (out)</Label>
              <Input
                type="number"
                value={formData.fork_rebound_clickers}
                onChange={(e) => setFormData({ ...formData, fork_rebound_clickers: parseFloat(e.target.value) })}
                step="0.5"
              />
            </div>
            <div>
              <Label>Oil Level (mm)</Label>
              <Input
                type="number"
                value={formData.fork_oil_level}
                onChange={(e) => setFormData({ ...formData, fork_oil_level: parseFloat(e.target.value) })}
              />
            </div>
            <div>
              <Label>Oil Weight</Label>
              <Input
                value={formData.fork_oil_weight}
                onChange={(e) => setFormData({ ...formData, fork_oil_weight: e.target.value })}
                placeholder="5W, 10W, etc."
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <Label className="text-base">Compression Shim Stack</Label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => addShim('fork_compression_shim_stack')}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Shim
              </Button>
            </div>
            <div className="space-y-2">
              {formData.fork_compression_shim_stack.map((shim, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    placeholder="Valve name (e.g., X-Ring Leg 0 - SFG)"
                    value={shim.valve_name}
                    onChange={(e) => updateShim('fork_compression_shim_stack', idx, 'valve_name', e.target.value)}
                    className="flex-1"
                  />
                  <Input
                    placeholder="Shim spec (e.g., 24.1/0.1)"
                    value={shim.shim_spec}
                    onChange={(e) => updateShim('fork_compression_shim_stack', idx, 'shim_spec', e.target.value)}
                    className="w-32"
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => removeShim('fork_compression_shim_stack', idx)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <Label className="text-base">Rebound Shim Stack</Label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => addShim('fork_rebound_shim_stack')}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Shim
              </Button>
            </div>
            <div className="space-y-2">
              {formData.fork_rebound_shim_stack.map((shim, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    placeholder="Valve name"
                    value={shim.valve_name}
                    onChange={(e) => updateShim('fork_rebound_shim_stack', idx, 'valve_name', e.target.value)}
                    className="flex-1"
                  />
                  <Input
                    placeholder="Shim spec"
                    value={shim.shim_spec}
                    onChange={(e) => updateShim('fork_rebound_shim_stack', idx, 'shim_spec', e.target.value)}
                    className="w-32"
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => removeShim('fork_rebound_shim_stack', idx)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="shock" className="space-y-4">
          <h3 className="font-bold text-lg mt-4">Shock Settings</h3>
          
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>LSC (clicks out)</Label>
              <Input
                type="number"
                value={formData.shock_low_speed_compression}
                onChange={(e) => setFormData({ ...formData, shock_low_speed_compression: parseFloat(e.target.value) })}
                step="0.5"
              />
            </div>
            <div>
              <Label>HSC (turns out)</Label>
              <Input
                type="number"
                value={formData.shock_high_speed_compression}
                onChange={(e) => setFormData({ ...formData, shock_high_speed_compression: parseFloat(e.target.value) })}
                step="0.25"
              />
            </div>
            <div>
              <Label>Rebound (clicks out)</Label>
              <Input
                type="number"
                value={formData.shock_rebound}
                onChange={(e) => setFormData({ ...formData, shock_rebound: parseFloat(e.target.value) })}
                step="0.5"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <Label className="text-base">Compression Shim Stack</Label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => addShim('shock_compression_shim_stack')}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Shim
              </Button>
            </div>
            <div className="space-y-2">
              {formData.shock_compression_shim_stack.map((shim, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    placeholder="Valve name"
                    value={shim.valve_name}
                    onChange={(e) => updateShim('shock_compression_shim_stack', idx, 'valve_name', e.target.value)}
                    className="flex-1"
                  />
                  <Input
                    placeholder="Shim spec"
                    value={shim.shim_spec}
                    onChange={(e) => updateShim('shock_compression_shim_stack', idx, 'shim_spec', e.target.value)}
                    className="w-32"
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => removeShim('shock_compression_shim_stack', idx)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <Label className="text-base">Rebound Shim Stack</Label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => addShim('shock_rebound_shim_stack')}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Shim
              </Button>
            </div>
            <div className="space-y-2">
              {formData.shock_rebound_shim_stack.map((shim, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    placeholder="Valve name"
                    value={shim.valve_name}
                    onChange={(e) => updateShim('shock_rebound_shim_stack', idx, 'valve_name', e.target.value)}
                    className="flex-1"
                  />
                  <Input
                    placeholder="Shim spec"
                    value={shim.shim_spec}
                    onChange={(e) => updateShim('shock_rebound_shim_stack', idx, 'shim_spec', e.target.value)}
                    className="w-32"
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => removeShim('shock_rebound_shim_stack', idx)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="additional" className="space-y-4">
          <h3 className="font-bold text-lg mt-4">Additional Specs</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Fork Spring Rate</Label>
              <Input
                value={formData.fork_spring_rate}
                onChange={(e) => setFormData({ ...formData, fork_spring_rate: e.target.value })}
                placeholder="e.g., 4.8 N/mm"
              />
            </div>
            <div>
              <Label>Shock Spring Rate</Label>
              <Input
                value={formData.shock_spring_rate}
                onChange={(e) => setFormData({ ...formData, shock_spring_rate: e.target.value })}
                placeholder="e.g., 58 N/mm"
              />
            </div>
            <div>
              <Label>Front Sag (mm)</Label>
              <Input
                type="number"
                value={formData.front_sag}
                onChange={(e) => setFormData({ ...formData, front_sag: parseFloat(e.target.value) })}
              />
            </div>
            <div>
              <Label>Rear Sag (mm)</Label>
              <Input
                type="number"
                value={formData.rear_sag}
                onChange={(e) => setFormData({ ...formData, rear_sag: parseFloat(e.target.value) })}
              />
            </div>
            <div>
              <Label>Rider Weight (lbs with gear)</Label>
              <Input
                type="number"
                value={formData.rider_weight}
                onChange={(e) => setFormData({ ...formData, rider_weight: parseFloat(e.target.value) })}
              />
            </div>
          </div>

          <div>
            <Label>Notes</Label>
            <Textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Track conditions, rider feedback, setup changes, etc."
              rows={4}
            />
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          Save Setup
        </Button>
      </div>
    </form>
  );
}