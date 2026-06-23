
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Car, Wrench, Settings, Clock, Award, MapPin, Phone, Mail, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
              <Car className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold">Dalton & Sons</h1>
              <p className="text-blue-200 text-lg">Your Trusted Auto Service Center</p>
            </div>
          </div>
          
          <p className="text-xl md:text-2xl text-blue-100 mb-4 max-w-2xl">
            Professional automotive and motorcycle servicing in the heart of Geelong
          </p>
          
          <p className="text-lg text-blue-200 mb-8 max-w-2xl">
            From routine maintenance to specialized motorcycle suspension tuning, we deliver expert service with a personal touch.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to={createPageUrl("Dashboard")}>
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-8 py-6 h-auto gap-2">
                Access Dashboard
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <a href="#contact">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-8 py-6 h-auto">
                Contact Us
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md::text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive automotive care for cars and motorcycles in Geelong
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                  <Car className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Auto Service & Repair</h3>
                <p className="text-slate-600 mb-4">
                  Complete automotive servicing including engine diagnostics, brake repairs, oil changes, and general maintenance for all vehicle makes and models.
                </p>
                <ul className="space-y-2">
                  {['Engine Diagnostics', 'Brake Service', 'Oil Changes', 'General Maintenance'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-6">
                  <Wrench className="w-7 h-7 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Motorcycle Service</h3>
                <p className="text-slate-600 mb-4">
                  Specialized motorcycle servicing from routine maintenance to performance upgrades. We understand what riders need.
                </p>
                <ul className="space-y-2">
                  {['Regular Servicing', 'Performance Tuning', 'Chain & Sprockets', 'Tire Changes'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6">
                  <Settings className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Suspension Specialists</h3>
                <p className="text-slate-600 mb-4">
                  Expert suspension setup and tuning for motorcycles. Custom shim stacks, oil changes, and clicker adjustments for optimal performance.
                </p>
                <ul className="space-y-2">
                  {['Fork Servicing', 'Shock Rebuilds', 'Shim Stack Tuning', 'Suspension Setup'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Choose Dalton & Sons?</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Three generations of automotive expertise serving the Geelong community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Expert Technicians</h3>
              <p className="text-slate-600">
                Our experienced team brings decades of combined knowledge to every job, ensuring your vehicle receives the best care possible.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Prompt Service</h3>
              <p className="text-slate-600">
                We value your time. Our efficient service process gets you back on the road quickly without compromising on quality.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Local & Trusted</h3>
              <p className="text-slate-600">
                A Geelong institution. We're part of the community and proud to serve our neighbors with honest, reliable service.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Service Your Vehicle?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Book your appointment today and experience the Dalton & Sons difference
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-8 py-6 h-auto">
                Get In Touch
              </Button>
            </a>
            <Link to={createPageUrl("Dashboard")}>
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-8 py-6 h-auto">
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Get In Touch</h2>
            <p className="text-lg text-slate-600">
              Visit us in Geelong or give us a call to discuss your vehicle's needs
            </p>
          </div>
          
          <Card className="border-none shadow-lg">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">Phone</h3>
                  <p className="text-slate-600">(555) 123-4567</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">Email</h3>
                  <p className="text-slate-600">service@daltonandsons.com.au</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">Location</h3>
                  <p className="text-slate-600">Geelong, Victoria</p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-200">
                <div className="bg-blue-50 rounded-lg p-6 text-center">
                  <h4 className="font-bold text-slate-900 mb-2">Business Hours</h4>
                  <div className="space-y-1 text-slate-600">
                    <p>Monday - Friday: 8:00 AM - 5:30 PM</p>
                    <p>Saturday: 8:00 AM - 1:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Car className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Dalton & Sons</span>
          </div>
          <p className="mb-4">Your Trusted Auto Service Center in Geelong</p>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Dalton & Sons. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
