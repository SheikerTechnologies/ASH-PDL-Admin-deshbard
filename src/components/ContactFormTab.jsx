/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, User, Landmark, Maximize, MessageSquare } from 'lucide-react';

export default function ContactFormTab({ onSubmitInquiry }) {
  const initialFormState = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const budgetOptions = [
    'BDT 2.0 - 3.5 Crore',
    'BDT 3.5 - 5.0 Crore',
    'BDT 5.5 - 7.0 Crore',
    'BDT 8.0 - 10.0 Crore',
    'BDT 10.0 Crore+'
  ];

  const sizeOptions = [
    '1,800 - 2,500 sqft',
    '2,500 - 3,500 sqft',
    '3,500 - 4,500 sqft',
    '4,500+ sqft'
  ];

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.firstName.trim()) tempErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) tempErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) tempErrors.phone = 'Phone number is required';
    if (!formData.message.trim()) tempErrors.message = 'Please provide a brief message';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const newInquiry = {
        ...formData,
        id: `inquiry-${Date.now()}`,
        status: 'Unread',
        submittedAt: new Date().toISOString()
      };

      onSubmitInquiry(newInquiry);
      setIsSubmitted(true);
      setFormData(initialFormState);
      setErrors({});
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  return (
    <div id="contact-form-root" className="animate-fade-in font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-800/60 gap-4">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-indigo-400 uppercase">Interactive Guest Form</span>
            <h1 className="text-2xl font-bold text-white tracking-tight mt-1">Client Connection Portal</h1>
          </div>
          <p className="text-xs text-slate-400 max-w-md">
            This tab acts as the <strong className="text-slate-200 font-semibold">User Client-Side Contact page</strong>. Submit your inquiry details below, and see them show up inside the Admin dashboard instantly.
          </p>
        </div>

        {/* Content Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Contact Info Card */}
          <div className="lg:col-span-4 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80 rounded-2xl p-6 space-y-6">
            <div className="space-y-2">
              <h2 className="text-base font-bold text-white tracking-wide">Apex Luxury HQ</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Connect with Dhaka’s leading developer of ultra-premium safe residences, high-end duplex architectural structures, and penthouses.
              </p>
            </div>

            <div className="border-t border-slate-800/80 pt-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-950/40 border border-indigo-900/40 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-slate-300">Head Office</p>
                  <p className="text-slate-400 mt-0.5 leading-relaxed">Road 12, Gulshan-2, Dhaka, 1212, Bangladesh</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-950/40 border border-indigo-900/40 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-slate-300">Sales Inquiries</p>
                  <p className="text-slate-400 mt-0.5 leading-relaxed">sales@apexportal-lux.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-950/40 border border-indigo-900/40 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-slate-300">Hotline</p>
                  <p className="text-slate-400 mt-0.5 leading-relaxed">+880 1711-APEX-LUX</p>
                </div>
              </div>
            </div>

            <div className="bg-indigo-950/20 border border-indigo-950 p-4 rounded-xl text-center space-y-1">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Real-time Connection</span>
              <p className="text-[11px] text-slate-400 leading-normal">
                Submissions are stored in state & synced immediately to your browser session's local storage.
              </p>
            </div>
          </div>

          {/* Right Panel: Form Area */}
          <div className="lg:col-span-8 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80 rounded-2xl p-6 lg:p-8 relative overflow-hidden">
            
            {isSubmitted ? (
              <div className="text-center py-10 space-y-5 animate-fade-in">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-950/50 border border-indigo-500/40 text-indigo-400 mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2 max-w-md mx-auto">
                  <h3 className="text-lg font-bold text-white tracking-wide">Inquiry Submitted Successfully!</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Thank you for your interest. Your contact profile and requirement details have been securely logged. 
                    Switch to the <strong className="text-indigo-400">Client Inquiries</strong> tab in the admin panel to view, inspect, and manage this lead.
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="inline-flex items-center gap-2 py-2 px-4 bg-indigo-600 hover:bg-indigo-500 text-slate-950 text-xs font-bold rounded-xl transition-all cursor-pointer shadow-lg shadow-indigo-950/20"
                  >
                    Send Another Submission
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 text-indigo-400">
                    <Landmark className="w-4 h-4" />
                    Luxury Property Acquisition Inquiry
                  </h3>
                  <p className="text-xs text-slate-400">
                    Provide your requirements below. All starred (*) fields are mandatory.
                  </p>
                </div>

                {/* Name Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-500" />
                      First Name <span className="text-indigo-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      placeholder="e.g. Fahim"
                      className={`w-full bg-slate-950 border ${errors.firstName ? 'border-red-500' : 'border-slate-800 hover:border-slate-700'} focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none transition-all placeholder:text-slate-700`}
                    />
                    {errors.firstName && (
                      <p className="text-[10px] text-red-400 font-semibold">{errors.firstName}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="lastName" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-500" />
                      Last Name <span className="text-indigo-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      placeholder="e.g. Hossain"
                      className={`w-full bg-slate-950 border ${errors.lastName ? 'border-red-500' : 'border-slate-800 hover:border-slate-700'} focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none transition-all placeholder:text-slate-700`}
                    />
                    {errors.lastName && (
                      <p className="text-[10px] text-red-400 font-semibold">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-500" />
                      Email Address <span className="text-indigo-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="e.g. email@example.com"
                      className={`w-full bg-slate-950 border ${errors.email ? 'border-red-500' : 'border-slate-800 hover:border-slate-700'} focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none transition-all placeholder:text-slate-700`}
                    />
                    {errors.email && (
                      <p className="text-[10px] text-red-400 font-semibold">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-500" />
                      Phone Number <span className="text-indigo-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="e.g. +880 1700-000000"
                      className={`w-full bg-slate-950 border ${errors.phone ? 'border-red-500' : 'border-slate-800 hover:border-slate-700'} focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none transition-all placeholder:text-slate-700`}
                    />
                    {errors.phone && (
                      <p className="text-[10px] text-red-400 font-semibold">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Message Field */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-slate-500" />
                    Your Message <span className="text-indigo-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Provide details about your desired duplex location, floor preferences, custom interior features, or scheduling expectations..."
                    className={`w-full bg-slate-950 border ${errors.message ? 'border-red-500' : 'border-slate-800 hover:border-slate-700'} focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none transition-all placeholder:text-slate-700 resize-none leading-relaxed`}
                  />
                  {errors.message && (
                    <p className="text-[10px] text-red-400 font-semibold">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 py-3 px-6 bg-indigo-500 hover:bg-indigo-400 text-slate-950 text-xs font-bold rounded-xl transition-all cursor-pointer shadow-lg shadow-indigo-950/20 active:scale-[0.98]"
                  >
                    <Send className="w-3.5 h-3.5 text-slate-950" />
                    <span>Send Inquiry Details</span>
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
