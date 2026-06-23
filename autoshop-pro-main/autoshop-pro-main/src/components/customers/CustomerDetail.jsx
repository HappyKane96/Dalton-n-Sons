import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Plus, Car, Wrench, User, Phone, Mail, MapPin, Settings, Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import VehicleForm from "../vehicles/VehicleForm";

export default function CustomerDetail({ customer, onBack }) {
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const queryClient = useQueryClient();

  const { data: vehicles = [] } = useQuery({
    queryKey: ['vehicles', customer.id],
    queryFn: () => base44.entities.Vehicle.filter({ customer_id: customer.id }),
  });

  const { data: allJobs = [] } = useQuery({
    queryKey: ['serviceJobs'],
    queryFn: () => base44.entities.ServiceJob.list('-created_date'),
  });

  const customerJobs = allJobs.filter(j => j.customer_id === customer.id);

  const createVehicleMutation = useMutation({
    mutationFn: (data) => base44.entities.Vehicle.create({ ...data, customer_id: customer.id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles', customer.id] });
      setShowVehicleForm(false);
      setEditingVehicle(null);
    },
  });

  const updateVehicleMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Vehicle.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles', customer.id] });
      setShowVehicleForm(false);
      setEditingVehicle(null);
    },
  });

  const deleteVehicleMutation = useMutation({
    mutationFn: (id) => base44.entities.Vehicle.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles', customer.id] });
      setDeleteConfirm(null);
    },
  });

  const handleVehicleSubmit = (data) => {
    if (editingVehicle) {
      updateVehicleMutation.mutate({ id: editingVehicle.id, data });
    } else {
      createVehicleMutation.mutate(data);
    }
  };

  const handleEditVehicle = (vehicle, e) => {
    e.stopPropagation();
    setEditingVehicle(vehicle);
    setShowVehicleForm(true);
  };

  const handleDeleteVehicle = (vehicle, e) => {
    e.stopPropagation();
    setDeleteConfirm(vehicle);
  };

  return (
    <div className="p-6 md:p-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Customers
        </Button>

        <Card className="mb-6 border-none shadow-sm bg-white">
          <CardHeader className="border-b border-slate-100">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold text-slate-900">{customer.name}</CardTitle>
                  <div className="space-y-1 mt-2">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Phone className="w-4 h-4" />
                      <span>{customer.phone}</span>
                    </div>
                    {customer.email && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <Mail className="w-4 h-4" />
                        <span>{customer.email}</span>
                      </div>
                    )}
                    {customer.address && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="w-4 h-4" />
                        <span>{customer.address}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
          {customer.notes && (
            <CardContent className="pt-4">
              <p className="text-slate-600">{customer.notes}</p>
            </CardContent>
          )}
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="border-b border-slate-100">
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg font-bold">Vehicles</CardTitle>
                <Button
                  size="sm"
                  onClick={() => {
                    setEditingVehicle(null);
                    setShowVehicleForm(!showVehicleForm);
                  }}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Vehicle
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {showVehicleForm && (
                <div className="mb-6 p-4 bg-slate-50 rounded-lg">
                  <VehicleForm
                    vehicle={editingVehicle}
                    onSubmit={handleVehicleSubmit}
                    onCancel={() => {
                      setShowVehicleForm(false);
                      setEditingVehicle(null);
                    }}
                  />
                </div>
              )}
              
              <div className="space-y-3">
                {vehicles.map((vehicle) => (
                  <div key={vehicle.id} className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                          <Car className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-slate-900">
                              {vehicle.year} {vehicle.make} {vehicle.model}
                            </h4>
                            <Badge variant="secondary" className="text-xs">
                              {vehicle.vehicle_type}
                            </Badge>
                          </div>
                          <div className="text-sm text-slate-500 mt-1 space-y-0.5">
                            {vehicle.license_plate && <p>Plate: {vehicle.license_plate}</p>}
                            {vehicle.vin && <p>VIN: {vehicle.vin}</p>}
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => handleEditVehicle(vehicle, e)}
                              className="gap-2"
                            >
                              <Edit className="w-3 h-3" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => handleDeleteVehicle(vehicle, e)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                            {vehicle.vehicle_type === 'motorcycle' && (
                              <Link to={createPageUrl(`SuspensionSetup?vehicleId=${vehicle.id}`)}>
                                <Button size="sm" variant="outline" className="gap-2">
                                  <Settings className="w-4 h-4" />
                                  Suspension
                                </Button>
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {vehicles.length === 0 && (
                  <p className="text-slate-400 text-center py-4">No vehicles added yet</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="text-lg font-bold">Service History</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {customerJobs.map((job) => {
                  const vehicle = vehicles.find(v => v.id === job.vehicle_id);
                  return (
                    <Link
                      key={job.id}
                      to={createPageUrl(`Invoice?jobId=${job.id}`)}
                      className="block p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                          <Wrench className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-slate-900">Job #{job.job_number}</h4>
                            <span className="text-lg font-bold text-slate-900">
                              ${job.total_amount?.toFixed(2)}
                            </span>
                          </div>
                          <p className="text-sm text-slate-500">
                            {vehicle ? `${vehicle.year} ${vehicle.make} ${vehicle.model}` : 'Vehicle'}
                          </p>
                          <p className="text-xs text-slate-400 mt-1">
                            {format(new Date(job.service_date), "MMM d, yyyy")}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
                {customerJobs.length === 0 && (
                  <p className="text-slate-400 text-center py-4">No service history yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <AlertDialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Vehicle</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete {deleteConfirm?.year} {deleteConfirm?.make} {deleteConfirm?.model}? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => deleteVehicleMutation.mutate(deleteConfirm.id)}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}