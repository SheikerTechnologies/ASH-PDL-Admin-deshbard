/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Building2, 
  ArrowRight,
  Newspaper,
  Palette,
  LayoutTemplate,
  Inbox
} from 'lucide-react';

export default function OverviewTab({ 
  projects = [],
  blogs = [],
  designs = [],
  layouts = [],
  inquiries = [],
  onNavigateToProjects, 
  onNavigateToAddProject,
  onNavigateToBlogs,
  onNavigateToAddBlog,
  onNavigateToDesigns,
  onNavigateToLayouts,
  onNavigateToInquiries
}) {
  const safeProjects = Array.isArray(projects) ? projects : [];
  const safeBlogs = Array.isArray(blogs) ? blogs : [];
  const safeDesigns = Array.isArray(designs) ? designs : [];
  const safeLayouts = Array.isArray(layouts) ? layouts : [];
  const safeInquiries = Array.isArray(inquiries) ? inquiries : [];
  const totalProjects = safeProjects.length;
  const totalBlogs = safeBlogs.length;
  const totalDesigns = safeDesigns.length;
  const totalLayouts = safeLayouts.length;
  const totalInquiries = safeInquiries.length;
  const unreadInquiries = safeInquiries.filter(i => i?.status === 'Unread').length;

  return (
    <div id="overview-tab-root" className="min-h-[50vh] flex flex-col items-center justify-center py-6 px-4 animate-fade-in font-sans">
      <div className="w-full max-w-6xl space-y-8 font-sans">
        
        {/* Simple elegant illustration cards for count */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
         
          {/* Card 1: Client Inquiries */}
          <div className="relative bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-5 shadow-2xl overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/20 transition-all duration-300"></div>
            
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-950/40 border border-indigo-800/50 text-indigo-400">
                  <Inbox className="w-5.5 h-5.5" />
                </div>
                <button
                  type="button"
                  onClick={onNavigateToInquiries}
                  className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer"
                  title="View Inquiries"
                >
                  <ArrowRight className="w-4 h-4 text-indigo-400" />
                </button>
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="block text-4xl font-bold tracking-tight text-white font-mono">
                    {totalInquiries}
                  </span>
                  {unreadInquiries > 0 && (
                    <span className="text-[9px] font-bold text-red-450 bg-red-500/10 border border-red-500/20 px-1 py-0.5 rounded-md animate-pulse">
                      {unreadInquiries} new
                    </span>
                  )}
                </div>
                <p className="text-[10px] font-bold tracking-wider uppercase text-indigo-400/90">
                  Client Inquiries
                </p>
              </div>

              <div className="border-t border-slate-800/60 pt-3 text-[10px] text-slate-400 leading-relaxed">
                Received <span className="text-white font-medium">{totalInquiries}</span> custom contact forms from clients.
              </div>
            </div>
          </div> 
          {/* Card 2: Active Projects */}
          <div className="relative bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-5 shadow-2xl overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/20 transition-all duration-300"></div>
            
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-950/40 border border-indigo-800/50 text-indigo-400">
                  <Building2 className="w-5.5 h-5.5" />
                </div>
                <button
                  type="button"
                  onClick={onNavigateToProjects}
                  className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer"
                  title="View Projects"
                >
                  <ArrowRight className="w-4 h-4 text-indigo-400" />
                </button>
              </div>

              <div className="space-y-1">
                <span className="block text-4xl font-bold tracking-tight text-white font-mono">
                  {totalProjects}
                </span>
                <p className="text-[10px] font-bold tracking-wider uppercase text-indigo-400/90">
                  Active Projects
                </p>
              </div>

              <div className="border-t border-slate-800/60 pt-3 text-[10px] text-slate-400 leading-relaxed">
                Your portfolio has <span className="text-white font-medium">{totalProjects}</span> listed properties.
              </div>
            </div>
          </div>

          {/* Card 3: Design Portfolios */}
          <div className="relative bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-5 shadow-2xl overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/20 transition-all duration-300"></div>
            
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-950/40 border border-indigo-800/50 text-indigo-400">
                  <Palette className="w-5.5 h-5.5" />
                </div>
                <button
                  type="button"
                  onClick={onNavigateToDesigns}
                  className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer"
                  title="View Designs"
                >
                  <ArrowRight className="w-4 h-4 text-indigo-400" />
                </button>
              </div>

              <div className="space-y-1">
                <span className="block text-4xl font-bold tracking-tight text-white font-mono">
                  {totalDesigns}
                </span>
                <p className="text-[10px] font-bold tracking-wider uppercase text-indigo-400/90">
                  Design Works
                </p>
              </div>

              <div className="border-t border-slate-800/60 pt-3 text-[10px] text-slate-400 leading-relaxed">
                You have <span className="text-white font-medium">{totalDesigns}</span> high-end galleries uploaded.
              </div>
            </div>
          </div>

          {/* Card 4: Layout Designs */}
          <div className="relative bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-5 shadow-2xl overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/20 transition-all duration-300"></div>
            
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-950/40 border border-indigo-800/50 text-indigo-400">
                  <LayoutTemplate className="w-5.5 h-5.5" />
                </div>
                <button
                  type="button"
                  onClick={onNavigateToLayouts}
                  className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer"
                  title="View Layouts"
                >
                  <ArrowRight className="w-4 h-4 text-indigo-400" />
                </button>
              </div>

              <div className="space-y-1">
                <span className="block text-4xl font-bold tracking-tight text-white font-mono">
                  {totalLayouts}
                </span>
                <p className="text-[10px] font-bold tracking-wider uppercase text-indigo-400/90">
                  Layout Designs
                </p>
              </div>

              <div className="border-t border-slate-800/60 pt-3 text-[10px] text-slate-400 leading-relaxed">
                You have <span className="text-white font-medium">{totalLayouts}</span> layout files registered.
              </div>
            </div>
          </div>

          {/* Card 5: Active Blogs */}
          <div className="relative bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-5 shadow-2xl overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/20 transition-all duration-300"></div>
            
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-950/40 border border-indigo-800/50 text-indigo-400">
                  <Newspaper className="w-5.5 h-5.5" />
                </div>
                <button
                  type="button"
                  onClick={onNavigateToBlogs}
                  className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer"
                  title="View Blogs"
                >
                  <ArrowRight className="w-4 h-4 text-indigo-400" />
                </button>
              </div>

              <div className="space-y-1">
                <span className="block text-4xl font-bold tracking-tight text-white font-mono">
                  {totalBlogs}
                </span>
                <p className="text-[10px] font-bold tracking-wider uppercase text-indigo-400/90">
                  Active Blogs
                </p>
              </div>

              <div className="border-t border-slate-800/60 pt-3 text-[10px] text-slate-400 leading-relaxed">
                Your news section has <span className="text-white font-medium">{totalBlogs}</span> drafted or published articles.
              </div>
            </div>
          </div>


        </div>

        {/* Action Selectors Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <button
            type="button"
            onClick={onNavigateToProjects}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white text-xs font-semibold rounded-xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer shadow-md"
          >
            <span>Browse Listings</span>
          </button>

          <button
            type="button"
            onClick={onNavigateToDesigns}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white text-xs font-semibold rounded-xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer shadow-md"
          >
            <span>Design Portfolio</span>
          </button>

          <button
            type="button"
            onClick={onNavigateToLayouts}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white text-xs font-semibold rounded-xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer shadow-md"
          >
            <span>Layout Designs</span>
          </button>

          <button
            type="button"
            onClick={onNavigateToBlogs}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white text-xs font-semibold rounded-xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer shadow-md"
          >
            <span>Browse Blogs</span>
          </button>

          <button
            type="button"
            onClick={onNavigateToInquiries}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-slate-900 hover:bg-indigo-900/20 text-slate-200 hover:text-indigo-400 text-xs font-bold rounded-xl border border-slate-800 hover:border-indigo-950 transition-all cursor-pointer shadow-md"
          >
            <Inbox className="w-3.5 h-3.5" />
            <span>View Inquiries</span>
          </button>
        </div>

      </div>
    </div>
  );
}
