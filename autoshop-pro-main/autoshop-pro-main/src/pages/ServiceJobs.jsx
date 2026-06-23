import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus, Search, Calendar, DollarSign, Edit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import CreateJobForm from "../components/jobs/CreateJobForm";

export default function ServiceJobs() {
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { data: jobs = [] } = useQuery({
    queryKey: ['serviceJobs'],
    queryFn: () => base44.entities.ServiceJob.list('-created_date'),
  });

  const { data: customers = [] } = useQuery({
    queryKey: ['customers'],
    queryFn: () => base44.entities.Customer.list(),
  });

  const { data: vehicles = [] } = useQuery({
    queryKey: ['vehicles'],
    queryFn: () => base44.entities.Vehicle.list(),
  });

  const filteredJobs = jobs.filter(j =>
    j.job_number?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditClick = (job, e) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingJob(job);
    setShowForm(true);
  };

  return (
    <div className="p-6 md:p-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Service Jobs</h1>
            <p className="text-slate-500 mt-1">Track all service work</p>
          </div>
          <Button
            onClick={() => {
              setEditingJob(null);
              setShowForm(!showForm);
            }}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Service Job
          </Button>
        </div>

        {showForm && (
          <Card className="mb-6 border-none shadow-sm">
            <CardContent className="p-6">
              <CreateJobForm
                customers={customers}
                vehicles={vehicles}
                existingJob={editingJob}
                onComplete={() => {
                  setShowForm(false);
                  setEditingJob(null);
                }}
              />
            </CardContent>
          </Card>
        )}

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search by job number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white border-slate-200"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filteredJobs.map((job) => {
            const customer = customers.find(c => c.id === job.customer_id);
            const vehicle = vehicles.find(v => v.id === job.vehicle_id);
            
            return (
              <Link key={job.id} to={createPageUrl(`Invoice?jobId=${job.id}`)}>
                <Card className="border-none shadow-sm hover:shadow-md transition-all bg-white">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-slate-900">Job #{job.job_number}</h3>
                          <Badge 
                            variant="secondary"
                            className={
                              job.payment_status === 'paid' 
                                ? 'bg-green-50 text-green-700 border-green-200' 
                                : job.payment_status === 'partial'
                                ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                                : 'bg-orange-50 text-orange-700 border-orange-200'
                            }
                          >
                            {job.payment_status}
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-slate-600">
                            <span className="font-medium">{customer?.name}</span>
                            {vehicle && ` • ${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                          </p>
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Calendar className="w-3 h-3" />
                            {format(new Date(job.service_date), "MMMM d, yyyy")}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => handleEditClick(job, e)}
                          className="gap-2"
                        >
                          <Edit className="w-4 h-4" />
                          Edit
                        </Button>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-slate-500 text-xs mb-1">
                            <DollarSign className="w-3 h-3" />
                            <span>Total</span>
                          </div>
                          <div className="text-2xl font-bold text-slate-900">
                            ${job.total_amount?.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {filteredJobs.length === 0 && (
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="p-12 text-center">
              <p className="text-slate-400">No service jobs found</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}