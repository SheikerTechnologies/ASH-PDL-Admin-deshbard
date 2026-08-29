/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Sidebar.jsx – Navigation sidebar using React Router for URL-based routing.
 *
 * The active item is determined from the current URL (useLocation),
 * not from a passed-in activeTab prop.
 */

import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Building2, LogOut, Shield, Menu, X, Newspaper, Palette, LayoutTemplate, Inbox } from 'lucide-react';

// Map route paths to sidebar item IDs for active-state detection
const ROUTE_TO_ITEM = {
  '/admin': 'overview',
  '/admin/projects': 'projects',
  '/admin/projects/new': 'projects',
  '/admin/inquiries': 'inquiries',
  '/admin/designs': 'designs',
  '/admin/layouts': 'layouts',
  '/admin/blogs': 'blogs',
  '/admin/blogs/new': 'blogs',
};

function getActiveItemId(pathname) {
  // Check exact match first, then prefix match for edit routes
  if (ROUTE_TO_ITEM[pathname]) return ROUTE_TO_ITEM[pathname];
  if (pathname.startsWith('/admin/projects/edit/')) return 'projects';
  if (pathname.startsWith('/admin/blogs/edit/')) return 'blogs';
  return 'overview';
}

export default function Sidebar({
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
  const location = useLocation();
  const navigate = useNavigate();
  const activeTab = getActiveItemId(location.pathname);

  const menuItems = [
    {
      id: 'overview',
      label: 'Dashboard Overview',
      path: '/admin',
      icon: LayoutDashboard,
      description: 'Portfolio overview & charts',
    },
    {
      id: 'inquiries',
      label: 'Client Inquiries',
      path: '/admin/inquiries',
      icon: Inbox,
      description: 'Manage client submissions',
      badge: inquiriesCount,
    },
    {
      id: 'projects',
      label: 'Manage Projects',
      path: '/admin/projects',
      icon: Building2,
      description: 'Browse, edit & remove',
      badge: projectsCount,
    },
    {
      id: 'designs',
      label: 'Our Design Work',
      path: '/admin/designs',
      icon: Palette,
      description: 'Renderings & photo series',
      badge: designsCount,
    },
    {
      id: 'layouts',
      label: 'Layout Designs',
      path: '/admin/layouts',
      icon: LayoutTemplate,
      description: 'Specs & PDF documents',
      badge: layoutsCount,
    },
    {
      id: 'blogs',
      label: 'Blog Management',
      path: '/admin/blogs',
      icon: Newspaper,
      description: 'Manage articles & news',
      badge: blogsCount,
    },
  ];

  const handleNav = (path) => {
    navigate(path);
    if (window.innerWidth < 1024) {
      onToggle();
    }
  };

  return (
    <>
      {/* Mobile Header */}
      <header id="mobile-sidebar-header" className="lg:hidden bg-slate-900 border-b border-slate-800 h-14 px-4 flex items-center justify-between sticky top-0 z-40 w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden">
            <img src="/assets/ahspdl1.png" alt="AHS-PDL Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-bold text-white text-sm">AHS-PDL</span>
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
          <div className="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden">
            <img src="/assets/ahspdl1.png" alt="AHS-PDL Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h2 className="font-bold text-white text-lg leading-none">ASH-PDL</h2>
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
                onClick={() => handleNav(item.path)}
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
