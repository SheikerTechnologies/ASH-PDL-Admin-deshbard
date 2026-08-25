/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import {
  Inbox,
  Search,
  Trash2,
  Clock,
  Mail,
  Phone,
  Eye,
  X,
  Filter,
  MessageSquare,
  Sparkles,
  Calendar
} from 'lucide-react';

export default function InquiriesListTab({
  inquiries = [],
  onUpdateStatus,
  onDeleteInquiry,
  onReSeedInquiries
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  // Client-side filtered inquiries — combines search + status filter
  const filteredInquiries = useMemo(() => {
    const safe = Array.isArray(inquiries) ? inquiries : [];
    const term = searchTerm.trim().toLowerCase();

    return safe.filter((inq) => {
      // Status filter
      if (statusFilter !== "All" && inq.status !== statusFilter) {
        return false;
      }

      // Search filter (case-insensitive, partial match)
      if (term) {
        const firstName = (inq.firstName || "").toLowerCase();
        const lastName = (inq.lastName || "").toLowerCase();
        const email = (inq.email || "").toLowerCase();
        const phone = (inq.phone || "").toLowerCase();
        const message = (inq.message || "").toLowerCase();

        const matches =
          firstName.includes(term) ||
          lastName.includes(term) ||
          `${firstName} ${lastName}`.includes(term) ||
          email.includes(term) ||
          phone.includes(term) ||
          message.includes(term);

        if (!matches) return false;
      }

      return true;
    });
  }, [inquiries, searchTerm, statusFilter]);

  // Statistics based on ALL inquiries (unfiltered)
  const stats = useMemo(() => {
    const safe = Array.isArray(inquiries) ? inquiries : [];
    const total = safe.length;
    const unread = safe.filter(i => i?.status === 'Unread').length;
    const contacted = safe.filter(i => i?.status === 'Contacted').length;

    return { total, unread, contacted };
  }, [inquiries]);

  const formatDate = (isoStr) => {
    if (!isoStr) return 'N/A';
    const date = new Date(isoStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadgeStyles = (status) => {
    switch (status) {
      case 'Unread':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'Read':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Contacted':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-750';
    }
  };

  const isFiltered = searchTerm.trim() !== "" || statusFilter !== "All";

  return (
    <div id="inquiries-list-root" className="space-y-6 animate-fade-in font-sans">
      
      {/* Tab Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-800/60 gap-4">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-indigo-400 uppercase">Lead Management</span>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">Client Inquiries Inbox</h1>
        </div>
        
        {inquiries.length === 0 && onReSeedInquiries && (
          <button
            type="button"
            onClick={onReSeedInquiries}
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-indigo-950/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Demo Inquiries</span>
          </button>
        )}
      </div>

      {/* Summary Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 space-y-2">
          <p className="text-[10px] font-bold tracking-wider uppercase text-slate-450">Total Submissions</p>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-bold text-white font-mono">{stats.total}</span>
            <span className="text-[10px] bg-slate-850 px-2 py-0.5 rounded-full text-slate-400">All Time</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 space-y-2">
          <p className="text-[10px] font-bold tracking-wider uppercase text-red-400/90">Unread Leads</p>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-bold text-red-400 font-mono">{stats.unread}</span>
            {stats.unread > 0 && (
              <span className="text-[10px] bg-red-950/40 text-red-450 border border-red-900/30 px-2 py-0.5 rounded-full animate-pulse">
                Requires Action
              </span>
            )}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 space-y-2">
          <p className="text-[10px] font-bold tracking-wider uppercase text-emerald-450">Contacted Leads</p>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-bold text-emerald-450 font-mono">{stats.contacted}</span>
            <span className="text-[10px] bg-emerald-950/40 text-emerald-450 border border-emerald-900/30 px-2 py-0.5 rounded-full">
              Followed Up
            </span>
          </div>
        </div>

      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search leads by name, email, phone, message..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-250 focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-2.5 p-0.5 text-slate-500 hover:text-slate-300 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto self-end md:self-auto justify-end">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
          <span className="text-xs text-slate-450 font-semibold mr-1">Status:</span>
          <div className="inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800/60 text-xs">
            {['All', 'Unread', 'Read', 'Contacted'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  statusFilter === status 
                    ? 'bg-slate-800 text-white' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active filter indicator */}
      {isFiltered && (
        <div className="flex items-center gap-2 text-[11px] text-slate-450">
          <span className="font-semibold">
            Showing {filteredInquiries.length} of {inquiries.length} inquiries
          </span>
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-850 text-slate-350 rounded-md hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Search: "{searchTerm}"
              <X className="w-3 h-3" />
            </button>
          )}
          {statusFilter !== "All" && (
            <button
              type="button"
              onClick={() => setStatusFilter("All")}
              className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-850 text-slate-350 rounded-md hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Status: {statusFilter}
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      )}

      {/* Main Table / Grid of Inquiries */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden">
        {filteredInquiries.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-950 border border-slate-800 text-slate-500 mx-auto">
              <Inbox className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-300">
                {inquiries.length === 0 ? "No inquiries yet" : "No matching inquiries"}
              </h3>
              <p className="text-xs text-slate-550 max-w-xs mx-auto">
                {inquiries.length === 0
                  ? "No client inquiries have been submitted yet. Submit a client inquiry on the client form to see entries here."
                  : "No inquiries fit your current search and filter criteria. Try adjusting your search term or filter."}
              </p>
              {isFiltered && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setStatusFilter("All");
                  }}
                  className="text-xs text-indigo-400 hover:text-indigo-300 mt-2 transition-colors cursor-pointer"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800/80 bg-slate-950/40 text-[10px] font-bold tracking-widest text-slate-450 uppercase">
                  <th className="py-4 px-6">Client Profile</th>
                  <th className="py-4 px-4">Message Snippet</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredInquiries.map((inq) => (
                  <tr key={inq._id} className="hover:bg-slate-950/30 transition-colors group">
                    
                    {/* Client Profile Column */}
                    <td className="py-4 px-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-xs">
                            {inq.firstName} {inq.lastName}
                          </span>
                          {inq.status === 'Unread' && (
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span>
                          )}
                        </div>
                        <div className="space-y-0.5 font-mono text-[10px] text-slate-450">
                          <p className="flex items-center gap-1">
                            <Mail className="w-3 h-3 text-slate-550" />
                            <span>{inq.email}</span>
                          </p>
                          <p className="flex items-center gap-1">
                            <Phone className="w-3 h-3 text-slate-550" />
                            <span>{inq.phone}</span>
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Message Snippet */}
                    <td className="py-4 px-4 max-w-xs">
                      <div className="space-y-1">
                        <p className="text-xs text-slate-350 line-clamp-1 leading-relaxed">
                          {inq.message}
                        </p>
                        <span className="text-[10px] text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3 shrink-0" />
                          {formatDate(inq.createdAt)}
                        </span>
                      </div>
                    </td>

                    {/* Status Column */}
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 border rounded-md text-[10px] font-bold tracking-wide ${getStatusBadgeStyles(inq.status)}`}>
                        {inq.status}
                      </span>
                    </td>

                    {/* Actions Column */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedInquiry(inq)}
                          className="p-1.5 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-all cursor-pointer"
                          title="Open Inspection Details"
                        >
                          <Eye className="w-3.5 h-3.5 text-indigo-400" />
                        </button>

                        <select
                          value={inq.status}
                          onChange={(e) => onUpdateStatus(inq._id, e.target.value)}
                          className="text-[10px] font-bold bg-slate-950 border border-slate-800 text-slate-300 rounded-lg py-1.5 px-2 focus:outline-none transition-all cursor-pointer"
                        >
                          <option value="Unread">Unread</option>
                          <option value="Read">Read</option>
                          <option value="Contacted">Contacted</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => onDeleteInquiry(inq._id)}
                          className="p-1.5 bg-slate-950 hover:bg-red-950/20 text-slate-500 hover:text-red-400 border border-slate-800 hover:border-red-900/40 rounded-lg transition-all cursor-pointer"
                          title="Delete Lead"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Inquiry Detail Inspector Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden animate-scale-up">
            
            {/* Modal Header */}
            <div className="bg-slate-950 border-b border-slate-850 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Inbox className="w-4 h-4 text-indigo-400" />
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Inquiry Profile</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              
              {/* Header Profile Name */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-950 border border-indigo-800/40 flex items-center justify-center text-indigo-400 font-bold text-lg uppercase">
                 {selectedInquiry.firstName?.[0]}{selectedInquiry.lastName?.[0]}
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white tracking-wide">
                    {selectedInquiry.firstName} {selectedInquiry.lastName}
                  </h4>
                  <p className="text-[10px] text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>Submitted {formatDate(selectedInquiry.createdAt)}</span>
                  </p>
                </div>
              </div>

              {/* Status Update Quick Bar */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-semibold">Lead Status:</span>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 border rounded-md text-[10px] font-bold ${getStatusBadgeStyles(selectedInquiry.status)}`}>
                    {selectedInquiry.status}
                  </span>
                  <div className="h-4 w-[1px] bg-slate-800 mx-1"></div>
                  <div className="flex gap-1.5">
                    {['Unread', 'Read', 'Contacted'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          onUpdateStatus(selectedInquiry._id, st);
                          setSelectedInquiry(prev => ({ ...prev, status: st }));
                        }}
                        className={`px-2 py-1 text-[9px] font-bold rounded-md transition-colors cursor-pointer ${
                          selectedInquiry.status === st
                            ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                            : 'bg-slate-900 text-slate-450 hover:bg-slate-800 border border-transparent'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct Communication Channels */}
              <div className="bg-slate-950/40 border border-slate-850 rounded-xl p-4 space-y-3 text-xs">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Contact Coordinates</span>
                
                <div className="flex items-center justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-450 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-550" />
                    Email
                  </span>
                  <a href={`mailto:${selectedInquiry.email}`} className="font-mono text-xs text-indigo-400 hover:underline">
                    {selectedInquiry.email}
                  </a>
                </div>

                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-450 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-550" />
                    Phone
                  </span>
                  <a href={`tel:${selectedInquiry.phone}`} className="font-mono text-xs text-slate-200 hover:underline">
                    {selectedInquiry.phone}
                  </a>
                </div>
              </div>

              {/* Detailed Message Textarea */}
              <div className="space-y-2">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                  <MessageSquare className="w-3 h-3 text-indigo-400/90" />
                  Inquiry Message Requirements
                </span>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-850/80 text-xs text-slate-300 leading-relaxed max-h-36 overflow-y-auto font-sans whitespace-pre-line select-text">
                  "{selectedInquiry.message}"
                </div>
              </div>

            </div>

            {/* Modal Footer actions */}
            <div className="bg-slate-950 border-t border-slate-850 px-6 py-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  onDeleteInquiry(selectedInquiry._id);
                  setSelectedInquiry(null);
                }}
                className="py-2 px-3 text-[11px] font-bold text-red-400 bg-red-950/20 hover:bg-red-900/30 rounded-lg flex items-center gap-1 transition-colors cursor-pointer border border-red-900/30"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Lead</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="py-2 px-4 text-[11px] font-bold text-slate-200 bg-slate-850 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer border border-slate-850"
              >
                Close Profile
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
