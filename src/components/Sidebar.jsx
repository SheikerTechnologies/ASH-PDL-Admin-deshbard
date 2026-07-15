/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LayoutDashboard, ListFilter, PlusCircle, LogOut, Shield, Home, Menu, X, BookOpen, PenSquare, Images, Layers, MessageSquare, Inbox } from 'lucide-react';

export default function Sidebar({
  activeTab,
  onTabChange,
  adminEmail,
  onLogout,
  isOpen,
  onToggle,
  projectsCount,
  blogsCount = 0,
  designsCount = 0,
  layoutsCount = 0,
  inquiriesCount = 0,
}) {
  const menuItems = [
    {
      id: 'overview',
      label: 'Dashboard Overview',
      icon: LayoutDashboard,
      description: 'Portfolio overview & charts',
    },
    {
      id: 'contact_form',
      label: 'Client Contact Form',
      icon: MessageSquare,
      description: 'Fill out guest contact form',
    },
    {
      id: 'inquiries',
      label: 'Client Inquiries',
      icon: Inbox,
      description: 'Manage client submissions',
      badge: inquiriesCount,
    },
    {
      id: 'projects',
      label: 'Manage Projects',
      icon: ListFilter,
      description: 'Browse, edit & remove',
      badge: projectsCount,
    },
    {
      id: 'designs',
      label: 'Our Design Work',
      icon: Images,
      description: 'Renderings & photo series',
      badge: designsCount,
    },
    {
      id: 'layouts',
      label: 'Layout Designs',
      icon: Layers,
      description: 'Specs & PDF documents',
      badge: layoutsCount,
    },
    {
      id: 'blogs',
      label: 'Blog Management',
      icon: BookOpen,
      description: 'Manage articles & news',
      badge: blogsCount,
    },
  ];

  return (
    <>
      {/* Mobile Header */}
      <header id="mobile-sidebar-header" className="lg:hidden bg-slate-900 border-b border-slate-800 h-14 px-4 flex items-center justify-between sticky top-0 z-40 w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <Home className="w-4 h-4 text-slate-950" />
          </div>
          <span className="font-bold text-white text-sm">Apex Admin</span>
        </div>
        <button
          type="button"
          onClick={onToggle}
          className="p-1.5 text-slate-400 hover:text-white"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Backdrop for Mobile */}
      {isOpen && (
        <div
          onClick={onToggle}
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-30 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="sidebar-container"
        className={`fixed inset-y-0 left-0 w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-40 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Section */}
        <div className="h-16 border-b border-slate-800 px-5 flex items-center gap-3 select-none shrink-0">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <Home className="w-4.5 h-4.5 text-slate-950 stroke-[2]" />
          </div>
          <div>
            <h2 className="font-bold text-white text-lg leading-none">Apex Portal</h2>
            <span className="text-[11px] text-indigo-400 font-semibold tracking-wide block mt-1">Admin Console</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onTabChange(item.id);
                  if (window.innerWidth < 1024) {
                    onToggle();
                  }
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                  isActive
                    ? 'bg-slate-800 text-white font-medium'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-indigo-400' : 'text-slate-500'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold truncate">
                      {item.label}
                    </span>
                    {item.badge !== undefined && (
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-850 text-slate-500'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Admin Footer */}
        <div className="p-4 border-t border-slate-800 shrink-0">
          <div className="bg-slate-950 p-3 rounded-lg">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-slate-900 rounded flex items-center justify-center text-indigo-400 shrink-0">
                <Shield className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-300 leading-none">Admin</p>
                <p className="text-[11px] text-slate-400 truncate mt-1 font-mono">{adminEmail}</p>
              </div>
            </div>
            
            <button
              type="button"
              onClick={onLogout}
              className="w-full mt-2.5 py-2 px-2.5 bg-slate-900 hover:bg-red-500 hover:text-white text-slate-300 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm border border-slate-800 hover:border-red-600"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
