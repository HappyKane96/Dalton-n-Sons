import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { DollarSign, Wrench, AlertCircle, TrendingUp, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format, subMonths, startOfMonth } from "date-fns";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const { data: jobs = [] } = useQuery({
    queryKey: ['serviceJobs'],
    queryFn: () => base44.entities.ServiceJob.list('-created_date'),
  });

  const { data: customers = [] } = useQuery({
    queryKey: ['customers'],
    queryFn: () => base44.entities.Customer.list(),
  });

  const unpaidJobs = jobs.filter(j => j.payment_status === 'unpaid');
  const totalRevenue = jobs.filter(j => j.payment_status === 'paid').reduce((sum, j) => sum + (j.total_amount || 0), 0);
  const pendingRevenue = unpaidJobs.reduce((sum, j) => sum + (j.total_amount || 0), 0);
  const recentJobs = jobs.slice(0, 5);

  // Build last 12 months chart data
  const monthlyData = Array.from({ length: 12 }, (_, i) => {
    const month = subMonths(new Date(), 11 - i);
    const key = format(month, "yyyy-MM");
    const label = format(month, "MMM yy");
    const count = jobs.filter(j => j.service_date && j.service_date.startsWith(key)).length;
    return { month: label, jobs: count };
  });

  return (
    <div className="p-6 md:p-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview of your auto shop</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-sm font-medium text-slate-500">Total Jobs</CardTitle>
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Wrench className="w-4 h-4 text-blue-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{jobs.length}</div>
              <p className="text-xs text-slate-500 mt-1">All time</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-sm font-medium text-slate-500">Revenue (Paid)</CardTitle>
                <div className="p-2 bg-green-50 rounded-lg">
                  <DollarSign className="w-4 h-4 text-green-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">${totalRevenue.toFixed(2)}</div>
              <p className="text-xs text-slate-500 mt-1">Collected</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-sm font-medium text-slate-500">Pending Payment</CardTitle>
                <div className="p-2 bg-orange-50 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-orange-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">${pendingRevenue.toFixed(2)}</div>
              <p className="text-xs text-orange-600 mt-1">{unpaidJobs.length} unpaid jobs</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-sm font-medium text-slate-500">Total Customers</CardTitle>
                <div className="p-2 bg-purple-50 rounded-lg">
                  <TrendingUp className="w-4 h-4 text-purple-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{customers.length}</div>
              <p className="text-xs text-slate-500 mt-1">Active clients</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white mb-6">
          <CardHeader className="border-b border-slate-100">
            <CardTitle className="text-lg font-bold text-slate-900">Jobs per Month</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={monthlyData} margin={{ top: 4, right: 16, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#94a3b8" }} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13 }}
                  formatter={(v) => [v, "Jobs"]}
                />
                <Bar dataKey="jobs" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="border-b border-slate-100">
            <CardTitle className="text-lg font-bold text-slate-900">Recent Service Jobs</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {recentJobs.length === 0 ? (
              <div className="p-8 text-center text-slate-400">
                <Wrench className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No service jobs yet</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentJobs.map((job) => (
                  <Link
                    key={job.id}
                    to={createPageUrl(`Invoice?jobId=${job.id}`)}
                    className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-semibold text-slate-900">Job #{job.job_number}</span>
                        <Badge 
                          variant="secondary"
                          className={
                            job.payment_status === 'paid' 
                              ? 'bg-green-50 text-green-700 border-green-200' 
                              : 'bg-orange-50 text-orange-700 border-orange-200'
                          }
                        >
                          {job.payment_status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(job.service_date), "MMM d, yyyy")}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-slate-900">${job.total_amount?.toFixed(2)}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}