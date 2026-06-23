
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

export default function InvoiceTemplateForm({ template, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(template || {
    template_name: "",
    company_name: "Dalton & Sons",
    company_tagline: "Your Auto Service Center",
    company_phone: "(555) 123-4567",
    company_email: "",
    company_address: "",
    header_color: "#1e40af",
    // New fields for bank details
    bank_name: "",
    account_name: "",
    account_number: "",
    routing_number: "",
    // New fields for tax adjustment
    tax_rate: 0.0, // Default tax rate as a decimal (e.g., 0.05 for 5%)
    show_company_info: true,
    show_vehicle_details: true,
    show_line_items: true,
    // New display options
    show_bank_details: false,
    show_tax_adjustment: false,
    footer_text: "Thank you for your business!",
    terms_and_conditions: "",
    is_default: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-lg font-bold text-slate-900 mb-4">
        {template ? 'Edit Template' : 'New Template'}
      </h3>

      <div>
        <Label htmlFor="template_name">Template Name *</Label>
        <Input
          id="template_name"
          value={formData.template_name}
          onChange={(e) => setFormData({ ...formData, template_name: e.target.value })}
          placeholder="e.g., Standard Invoice, Motorcycle Service"
          required
        />
      </div>

      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900">Company Information</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="company_name">Company Name</Label>
            <Input
              id="company_name"
              value={formData.company_name}
              onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="company_tagline">Tagline</Label>
            <Input
              id="company_tagline"
              value={formData.company_tagline}
              onChange={(e) => setFormData({ ...formData, company_tagline: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="company_phone">Phone</Label>
            <Input
              id="company_phone"
              value={formData.company_phone}
              onChange={(e) => setFormData({ ...formData, company_phone: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="company_email">Email</Label>
            <Input
              id="company_email"
              type="email"
              value={formData.company_email}
              onChange={(e) => setFormData({ ...formData, company_email: e.target.value })}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="company_address">Address</Label>
          <Input
            id="company_address"
            value={formData.company_address}
            onChange={(e) => setFormData({ ...formData, company_address: e.target.value })}
            placeholder="123 Main St, City, State ZIP"
          />
        </div>

        <div>
          <Label htmlFor="header_color">Header Color</Label>
          <div className="flex gap-2">
            <Input
              id="header_color"
              type="color"
              value={formData.header_color}
              onChange={(e) => setFormData({ ...formData, header_color: e.target.value })}
              className="w-20"
            />
            <Input
              value={formData.header_color}
              onChange={(e) => setFormData({ ...formData, header_color: e.target.value })}
              placeholder="#1e40af"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900">Bank Details (for customer payments)</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="bank_name">Bank Name</Label>
            <Input
              id="bank_name"
              value={formData.bank_name}
              onChange={(e) => setFormData({ ...formData, bank_name: e.target.value })}
              placeholder="e.g., Wells Fargo"
            />
          </div>
          <div>
            <Label htmlFor="account_name">Account Name</Label>
            <Input
              id="account_name"
              value={formData.account_name}
              onChange={(e) => setFormData({ ...formData, account_name: e.target.value })}
              placeholder="Dalton & Sons"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="account_number">Account Number</Label>
            <Input
              id="account_number"
              value={formData.account_number}
              onChange={(e) => setFormData({ ...formData, account_number: e.target.value })}
              placeholder="123456789"
            />
          </div>
          <div>
            <Label htmlFor="routing_number">Routing Number</Label>
            <Input
              id="routing_number"
              value={formData.routing_number}
              onChange={(e) => setFormData({ ...formData, routing_number: e.target.value })}
              placeholder="021000021"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900">Tax Adjustment</h4>
        
        <div>
          <Label htmlFor="tax_rate">Tax Rate (%)</Label>
          <Input
            id="tax_rate"
            type="number"
            step="0.01" // Allows for decimal tax rates
            value={formData.tax_rate}
            onChange={(e) => setFormData({ ...formData, tax_rate: parseFloat(e.target.value || '0') })}
            placeholder="e.g., 5.0 for 5%"
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="show_tax_adjustment">Show Tax Adjustment on Invoice</Label>
          <Switch
            id="show_tax_adjustment"
            checked={formData.show_tax_adjustment}
            onCheckedChange={(checked) => setFormData({ ...formData, show_tax_adjustment: checked })}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900">Display Options</h4>
        
        <div className="flex items-center justify-between">
          <Label htmlFor="show_company_info">Show Company Info</Label>
          <Switch
            id="show_company_info"
            checked={formData.show_company_info}
            onCheckedChange={(checked) => setFormData({ ...formData, show_company_info: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="show_vehicle_details">Show Vehicle Details</Label>
          <Switch
            id="show_vehicle_details"
            checked={formData.show_vehicle_details}
            onCheckedChange={(checked) => setFormData({ ...formData, show_vehicle_details: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="show_line_items">Show Line Items</Label>
          <Switch
            id="show_line_items"
            checked={formData.show_line_items}
            onCheckedChange={(checked) => setFormData({ ...formData, show_line_items: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="show_bank_details">Show Bank Details on Invoice</Label>
          <Switch
            id="show_bank_details"
            checked={formData.show_bank_details}
            onCheckedChange={(checked) => setFormData({ ...formData, show_bank_details: checked })}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900">Footer & Terms</h4>
        
        <div>
          <Label htmlFor="footer_text">Footer Text</Label>
          <Input
            id="footer_text"
            value={formData.footer_text}
            onChange={(e) => setFormData({ ...formData, footer_text: e.target.value })}
          />
        </div>

        <div>
          <Label htmlFor="terms_and_conditions">Terms & Conditions</Label>
          <Textarea
            id="terms_and_conditions"
            value={formData.terms_and_conditions}
            onChange={(e) => setFormData({ ...formData, terms_and_conditions: e.target.value })}
            placeholder="Payment terms, warranty info, etc."
            rows={4}
          />
        </div>
      </div>

      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
        <Label htmlFor="is_default">Set as Default Template</Label>
        <Switch
          id="is_default"
          checked={formData.is_default}
          onCheckedChange={(checked) => setFormData({ ...formData, is_default: checked })}
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          {template ? 'Update' : 'Create'} Template
        </Button>
      </div>
    </form>
  );
}
