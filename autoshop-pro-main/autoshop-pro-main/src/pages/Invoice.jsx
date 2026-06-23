
import React, { useRef, useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Printer, CheckCircle, Edit } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CreateJobForm from "../components/jobs/CreateJobForm";

export default function Invoice() {
  const navigate = useNavigate();
  const printRef = useRef();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  
  const urlParams = new URLSearchParams(window.location.search);
  const jobId = urlParams.get('jobId');

  const { data: job } = useQuery({
    queryKey: ['serviceJob', jobId],
    queryFn: async () => {
      const jobs = await base44.entities.ServiceJob.filter({ id: jobId });
      return jobs[0];
    },
    enabled: !!jobId,
  });

  const { data: customer } = useQuery({
    queryKey: ['customer', job?.customer_id],
    queryFn: async () => {
      const customers = await base44.entities.Customer.filter({ id: job.customer_id });
      return customers[0];
    },
    enabled: !!job?.customer_id,
  });

  const { data: vehicle } = useQuery({
    queryKey: ['vehicle', job?.vehicle_id],
    queryFn: async () => {
      const vehicles = await base44.entities.Vehicle.filter({ id: job.vehicle_id });
      return vehicles[0];
    },
    enabled: !!job?.vehicle_id,
  });

  const { data: customers = [] } = useQuery({
    queryKey: ['customers'],
    queryFn: () => base44.entities.Customer.list(),
    enabled: isEditing,
  });

  const { data: vehicles = [] } = useQuery({
    queryKey: ['vehicles'],
    queryFn: () => base44.entities.Vehicle.list(),
    enabled: isEditing,
  });

  const { data: templates = [] } = useQuery({
    queryKey: ['invoiceTemplates'],
    queryFn: () => base44.entities.InvoiceTemplate.list(),
  });

  const template = templates.find(t => t.is_default) || templates[0] || {
    company_name: "Dalton & Sons",
    company_tagline: "Your Auto Service Center",
    company_phone: "(555) 123-4567",
    show_company_info: true,
    show_vehicle_details: true,
    show_line_items: true,
    footer_text: "Thank you for your business!",
    header_color: "#1e40af",
    show_bank_details: false,
  };

  const updatePaymentMutation = useMutation({
    mutationFn: (status) => base44.entities.ServiceJob.update(jobId, { payment_status: status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['serviceJob', jobId] });
      queryClient.invalidateQueries({ queryKey: ['serviceJobs'] });
    },
  });

  // Set document title to job number for print filename
  useEffect(() => {
    if (job?.job_number) {
      document.title = `Invoice-${job.job_number}`;
    }
    return () => {
      // Reset document title when component unmounts or job number changes
      document.title = "Dalton & Sons"; 
    };
  }, [job?.job_number]);

  const handlePrint = () => {
    window.print();
  };

  if (!job) return null;

  if (isEditing) {
    return (
      <div className="p-6 md:p-8 bg-slate-50 min-h-screen">
        <div className="max-w-5xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => setIsEditing(false)}
            className="mb-6 gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Cancel Edit
          </Button>
          <Card className="border-none shadow-sm bg-white p-6">
            <CreateJobForm
              customers={customers}
              vehicles={vehicles}
              existingJob={job}
              onComplete={() => setIsEditing(false)}
            />
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="print:hidden bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl("ServiceJobs"))}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </Button>
          <div className="flex gap-2">
            <Button
              onClick={() => setIsEditing(true)}
              variant="outline"
              className="gap-2"
            >
              <Edit className="w-4 h-4" />
              Edit Job
            </Button>
            {job.payment_status !== 'paid' && (
              <Button
                onClick={() => updatePaymentMutation.mutate('paid')}
                className="bg-green-600 hover:bg-green-700 gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Mark as Paid
              </Button>
            )}
            <Button
              onClick={handlePrint}
              variant="outline"
              className="gap-2"
            >
              <Printer className="w-4 h-4" />
              Print
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-12">
        <Card ref={printRef} className="max-w-4xl mx-auto bg-white shadow-lg border-none print:shadow-none">
          <div className="p-12">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h1 className="text-4xl font-bold mb-2" style={{ color: template.header_color }}>INVOICE</h1>
                <p className="text-slate-500">Job #{job.job_number}</p>
              </div>
              {template.show_company_info && (
                <div className="text-right">
                  <h2 className="text-2xl font-bold mb-2" style={{ color: template.header_color }}>
                    {template.company_name}
                  </h2>
                  <p className="text-sm text-slate-600">{template.company_tagline}</p>
                  <p className="text-sm text-slate-600">Phone: {template.company_phone}</p>
                  {template.company_email && (
                    <p className="text-sm text-slate-600">Email: {template.company_email}</p>
                  )}
                  {template.company_address && (
                    <p className="text-sm text-slate-600 mt-1">{template.company_address}</p>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-8 mb-12 pb-8 border-b border-slate-200">
              <div>
                <h3 className="font-bold text-slate-700 mb-3 uppercase text-sm tracking-wide">Bill To</h3>
                <div className="space-y-1">
                  <p className="font-semibold text-slate-900">{customer?.name}</p>
                  {customer?.email && <p className="text-sm text-slate-600">{customer.email}</p>}
                  <p className="text-sm text-slate-600">{customer?.phone}</p>
                  {customer?.address && <p className="text-sm text-slate-600">{customer.address}</p>}
                </div>
              </div>
              {template.show_vehicle_details && vehicle && (
                <div>
                  <h3 className="font-bold text-slate-700 mb-3 uppercase text-sm tracking-wide">Vehicle Details</h3>
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-900">
                      {vehicle.year} {vehicle.make} {vehicle.model}
                    </p>
                    {vehicle.license_plate && (
                      <p className="text-sm text-slate-600">Plate: {vehicle.license_plate}</p>
                    )}
                    {vehicle.vin && (
                      <p className="text-sm text-slate-600">VIN: {vehicle.vin}</p>
                    )}
                    {job.mileage_at_service && (
                      <p className="text-sm text-slate-600">Mileage: {job.mileage_at_service.toLocaleString()}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-8 mb-12">
              <div>
                <p className="text-sm text-slate-500">Service Date</p>
                <p className="font-semibold text-slate-900">{format(new Date(job.service_date), "MMMM d, yyyy")}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Payment Status</p>
                <Badge 
                  className={
                    job.payment_status === 'paid' 
                      ? 'bg-green-50 text-green-700 border-green-200' 
                      : 'bg-orange-50 text-orange-700 border-orange-200'
                  }
                >
                  {job.payment_status}
                </Badge>
              </div>
            </div>

            {template.show_line_items && (
              <>
                {job.services_performed?.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-bold text-slate-900 mb-4 text-lg">Services Performed</h3>
                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="text-left p-4 text-sm font-semibold text-slate-700">Description</th>
                            <th className="text-right p-4 text-sm font-semibold text-slate-700">Hours</th>
                            <th className="text-right p-4 text-sm font-semibold text-slate-700">Rate</th>
                            <th className="text-right p-4 text-sm font-semibold text-slate-700">Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {job.services_performed.map((service, idx) => (
                            <tr key={idx}>
                              <td className="p-4 text-slate-900">{service.description}</td>
                              <td className="p-4 text-right text-slate-600">{service.labor_hours}</td>
                              <td className="p-4 text-right text-slate-600">${service.labor_rate?.toFixed(2)}</td>
                              <td className="p-4 text-right font-semibold text-slate-900">
                                ${service.labor_cost?.toFixed(2)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {job.parts_used?.length > 0 && (
                  <div className="mb-12">
                    <h3 className="font-bold text-slate-900 mb-4 text-lg">Parts Used</h3>
                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="text-left p-4 text-sm font-semibold text-slate-700">Part Name</th>
                            <th className="text-left p-4 text-sm font-semibold text-slate-700">Part #</th>
                            <th className="text-right p-4 text-sm font-semibold text-slate-700">Qty</th>
                            <th className="text-right p-4 text-sm font-semibold text-slate-700">Unit Price</th>
                            <th className="text-right p-4 text-sm font-semibold text-slate-700">Total</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {job.parts_used.map((part, idx) => (
                            <tr key={idx}>
                              <td className="p-4 text-slate-900">{part.part_name}</td>
                              <td className="p-4 text-slate-600">{part.part_number}</td>
                              <td className="p-4 text-right text-slate-600">{part.quantity}</td>
                              <td className="p-4 text-right text-slate-600">${part.unit_price?.toFixed(2)}</td>
                              <td className="p-4 text-right font-semibold text-slate-900">
                                ${part.total_price?.toFixed(2)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="flex justify-end">
              <div className="w-80 space-y-3">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold">${job.subtotal?.toFixed(2)}</span>
                </div>
                {job.tax_rate > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Tax Included ({(job.tax_rate * 100).toFixed(1)}%):</span>
                    <span className="font-semibold">${job.tax_amount?.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-2xl font-bold text-slate-900 pt-3 border-t-2 border-slate-300">
                  <span>Total:</span>
                  <span>${job.total_amount?.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {template.show_bank_details && (template.bank_name || template.account_number) && (
              <div className="mt-12 pt-8 border-t border-slate-200">
                <h3 className="font-bold text-slate-700 mb-3">Payment Information</h3>
                <div className="bg-slate-50 p-4 rounded-lg space-y-2 text-sm">
                  {template.bank_name && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Bank:</span>
                      <span className="font-semibold text-slate-900">{template.bank_name}</span>
                    </div>
                  )}
                  {template.account_name && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Account Name:</span>
                      <span className="font-semibold text-slate-900">{template.account_name}</span>
                    </div>
                  )}
                  {template.account_number && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Account Number:</span>
                      <span className="font-semibold text-slate-900">{template.account_number}</span>
                    </div>
                  )}
                  {template.routing_number && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Routing Number:</span>
                      <span className="font-semibold text-slate-900">{template.routing_number}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {job.notes && (
              <div className="mt-12 pt-8 border-t border-slate-200">
                <h3 className="font-bold text-slate-700 mb-2">Notes</h3>
                <p className="text-slate-600">{job.notes}</p>
              </div>
            )}

            {template.terms_and_conditions && (
              <div className="mt-8 pt-8 border-t border-slate-200">
                <h3 className="font-bold text-slate-700 mb-2">Terms & Conditions</h3>
                <p className="text-slate-600 text-sm whitespace-pre-wrap">{template.terms_and_conditions}</p>
              </div>
            )}

            <div className="mt-16 pt-8 border-t border-slate-200 text-center text-sm text-slate-500">
              <p>{template.footer_text}</p>
              <p className="mt-1">For questions about this invoice, please contact us at {template.company_phone}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
