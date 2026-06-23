import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Plus, Download, FileSpreadsheet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import SuspensionSetupForm from "../components/suspension/SuspensionSetupForm";

export default function SuspensionSetup() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  
  const urlParams = new URLSearchParams(window.location.search);
  const vehicleId = urlParams.get('vehicleId');

  const { data: vehicle } = useQuery({
    queryKey: ['vehicle', vehicleId],
    queryFn: async () => {
      const vehicles = await base44.entities.Vehicle.filter({ id: vehicleId });
      return vehicles[0];
    },
    enabled: !!vehicleId,
  });

  const { data: customer } = useQuery({
    queryKey: ['customer', vehicle?.customer_id],
    queryFn: async () => {
      const customers = await base44.entities.Customer.filter({ id: vehicle.customer_id });
      return customers[0];
    },
    enabled: !!vehicle?.customer_id,
  });

  const { data: setups = [] } = useQuery({
    queryKey: ['suspensionSetups', vehicleId],
    queryFn: () => base44.entities.SuspensionSetup.filter({ vehicle_id: vehicleId }, '-created_date'),
    enabled: !!vehicleId,
  });

  const createSetupMutation = useMutation({
    mutationFn: (data) => base44.entities.SuspensionSetup.create({ ...data, vehicle_id: vehicleId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suspensionSetups', vehicleId] });
      setShowForm(false);
    },
  });

  const exportToExcel = (setup) => {
    const lines = [];
    
    lines.push("FRONT FORK SPECS");
    lines.push("================");
    lines.push(`Setup Name:,${setup.setup_name || 'N/A'}`);
    lines.push(`Date:,${format(new Date(setup.setup_date), 'MM/dd/yyyy')}`);
    lines.push(`Bike:,${vehicle?.year} ${vehicle?.make} ${vehicle?.model}`);
    lines.push("");
    lines.push("Clicker Settings");
    lines.push(`Compression Clickers (out):,${setup.fork_compression_clickers || 0}`);
    lines.push(`Rebound Clickers (out):,${setup.fork_rebound_clickers || 0}`);
    lines.push("");
    lines.push("Oil Info");
    lines.push(`Oil Level (mm):,${setup.fork_oil_level || 'N/A'}`);
    lines.push(`Oil Weight:,${setup.fork_oil_weight || 'N/A'}`);
    lines.push("");
    
    if (setup.fork_compression_shim_stack?.length > 0) {
      lines.push("Compression Damping Shim Stack");
      lines.push("Valve Name,Shim Spec");
      setup.fork_compression_shim_stack.forEach(shim => {
        lines.push(`${shim.valve_name},${shim.shim_spec}`);
      });
      lines.push("");
    }
    
    if (setup.fork_rebound_shim_stack?.length > 0) {
      lines.push("Rebound Damping Shim Stack");
      lines.push("Valve Name,Shim Spec");
      setup.fork_rebound_shim_stack.forEach(shim => {
        lines.push(`${shim.valve_name},${shim.shim_spec}`);
      });
      lines.push("");
    }
    
    lines.push("");
    lines.push("REAR SHOCK SPECS");
    lines.push("================");
    lines.push("Clicker Settings");
    lines.push(`Low Speed Compression (out):,${setup.shock_low_speed_compression || 0}`);
    lines.push(`High Speed Compression (turns):,${setup.shock_high_speed_compression || 0}`);
    lines.push(`Rebound (out):,${setup.shock_rebound || 0}`);
    lines.push("");
    
    if (setup.shock_compression_shim_stack?.length > 0) {
      lines.push("Compression Damping Shim Stack");
      lines.push("Valve Name,Shim Spec");
      setup.shock_compression_shim_stack.forEach(shim => {
        lines.push(`${shim.valve_name},${shim.shim_spec}`);
      });
      lines.push("");
    }
    
    if (setup.shock_rebound_shim_stack?.length > 0) {
      lines.push("Rebound Damping Shim Stack");
      lines.push("Valve Name,Shim Spec");
      setup.shock_rebound_shim_stack.forEach(shim => {
        lines.push(`${shim.valve_name},${shim.shim_spec}`);
      });
      lines.push("");
    }
    
    lines.push("");
    lines.push("ADDITIONAL SPECS");
    lines.push("================");
    lines.push(`Fork Spring Rate:,${setup.fork_spring_rate || 'N/A'}`);
    lines.push(`Shock Spring Rate:,${setup.shock_spring_rate || 'N/A'}`);
    lines.push(`Front Sag (mm):,${setup.front_sag || 'N/A'}`);
    lines.push(`Rear Sag (mm):,${setup.rear_sag || 'N/A'}`);
    lines.push(`Rider Weight (lbs):,${setup.rider_weight || 'N/A'}`);
    
    if (setup.notes) {
      lines.push("");
      lines.push("Notes");
      lines.push(setup.notes);
    }

    const csvContent = lines.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${vehicle?.year}_${vehicle?.make}_${vehicle?.model}_${setup.setup_name}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!vehicle) return null;

  return (
    <div className="p-6 md:p-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>

        <Card className="mb-6 border-none shadow-sm bg-white">
          <CardHeader className="border-b border-slate-100">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <CardTitle className="text-2xl font-bold text-slate-900">
                  Suspension Setup: {vehicle.year} {vehicle.make} {vehicle.model}
                </CardTitle>
                {customer && (
                  <p className="text-slate-500 mt-1">{customer.name}</p>
                )}
              </div>
              <Button
                onClick={() => setShowForm(!showForm)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Setup
              </Button>
            </div>
          </CardHeader>
        </Card>

        {showForm && (
          <Card className="mb-6 border-none shadow-sm bg-white">
            <CardContent className="p-6">
              <SuspensionSetupForm
                onSubmit={(data) => createSetupMutation.mutate(data)}
                onCancel={() => setShowForm(false)}
              />
            </CardContent>
          </Card>
        )}

        <div className="grid gap-4">
          {setups.map((setup) => (
            <Card key={setup.id} className="border-none shadow-sm bg-white">
              <CardHeader className="border-b border-slate-100">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg font-bold text-slate-900">
                      {setup.setup_name}
                    </CardTitle>
                    <p className="text-sm text-slate-500 mt-1">
                      {format(new Date(setup.setup_date), "MMMM d, yyyy")}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => exportToExcel(setup)}
                    className="gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <FileSpreadsheet className="w-5 h-5 text-blue-600" />
                      Front Fork
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between p-2 bg-slate-50 rounded">
                        <span className="text-slate-600">Compression Clickers:</span>
                        <span className="font-semibold">{setup.fork_compression_clickers} out</span>
                      </div>
                      <div className="flex justify-between p-2 bg-slate-50 rounded">
                        <span className="text-slate-600">Rebound Clickers:</span>
                        <span className="font-semibold">{setup.fork_rebound_clickers} out</span>
                      </div>
                      <div className="flex justify-between p-2 bg-slate-50 rounded">
                        <span className="text-slate-600">Oil Level:</span>
                        <span className="font-semibold">{setup.fork_oil_level}mm</span>
                      </div>
                      <div className="flex justify-between p-2 bg-slate-50 rounded">
                        <span className="text-slate-600">Oil Weight:</span>
                        <span className="font-semibold">{setup.fork_oil_weight}</span>
                      </div>
                      {setup.fork_spring_rate && (
                        <div className="flex justify-between p-2 bg-slate-50 rounded">
                          <span className="text-slate-600">Spring Rate:</span>
                          <span className="font-semibold">{setup.fork_spring_rate}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <FileSpreadsheet className="w-5 h-5 text-green-600" />
                      Rear Shock
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between p-2 bg-slate-50 rounded">
                        <span className="text-slate-600">LSC:</span>
                        <span className="font-semibold">{setup.shock_low_speed_compression} out</span>
                      </div>
                      <div className="flex justify-between p-2 bg-slate-50 rounded">
                        <span className="text-slate-600">HSC:</span>
                        <span className="font-semibold">{setup.shock_high_speed_compression} turns</span>
                      </div>
                      <div className="flex justify-between p-2 bg-slate-50 rounded">
                        <span className="text-slate-600">Rebound:</span>
                        <span className="font-semibold">{setup.shock_rebound} out</span>
                      </div>
                      {setup.shock_spring_rate && (
                        <div className="flex justify-between p-2 bg-slate-50 rounded">
                          <span className="text-slate-600">Spring Rate:</span>
                          <span className="font-semibold">{setup.shock_spring_rate}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {setup.notes && (
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <h4 className="font-semibold text-slate-700 mb-2">Notes</h4>
                    <p className="text-slate-600 text-sm">{setup.notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}

          {setups.length === 0 && (
            <Card className="border-none shadow-sm bg-white">
              <CardContent className="p-12 text-center">
                <FileSpreadsheet className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                <p className="text-slate-400">No suspension setups recorded yet</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}