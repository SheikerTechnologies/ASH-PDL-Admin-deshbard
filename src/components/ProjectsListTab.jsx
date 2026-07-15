/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Building2, 
  Layers, 
  Trash2, 
  Edit, 
  Eye, 
  X, 
  ShieldCheck, 
  Sparkles,
  DollarSign,
  ArrowLeft,
  Plus
} from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';

export default function ProjectsListTab({ projects, onEditProject, onDeleteProject, onBack, onAddNewProject }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Selected project for Detailed Modal View
  const [selectedProject, setSelectedProject] = useState(null);
  const [deleteConfirmProj, setDeleteConfirmProj] = useState(null);

  // Formatting currency in BDT / Taka
  const formatCurrency = (value) => {
    if (value >= 10000000) {
      return `৳ ${(value / 10000000).toFixed(2)} Cr`;
    }
    if (value >= 100000) {
      return `৳ ${(value / 100000).toFixed(1)} Lac`;
    }
    return `৳ ${value.toLocaleString()}`;
  };

  // Filtered projects (ignoring Architecture Category)
  const filteredProjects = projects.filter((p) => {
    const matchesSearch = 
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.projectCode.toLowerCase().includes(search.toLowerCase()) ||
      p.location.area.toLowerCase().includes(search.toLowerCase()) ||
      p.location.city.toLowerCase().includes(search.toLowerCase());
      
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div id="projects-list-tab-root" className="space-y-6 animate-fade-in font-sans">
      
      {/* Back to Dashboard & Add Project Buttons */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="py-1.5 px-3 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white text-xs font-semibold rounded-lg border border-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-indigo-400" />
          <span>Back to Dashboard</span>
        </button>

        <button
          type="button"
          onClick={onAddNewProject}
          className="py-1.5 px-3.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-900/10 hover:scale-102 active:scale-98"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Project</span>
        </button>
      </div>

      {/* Search and Filters Section */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white tracking-wide">Property Portfolio ({filteredProjects.length})</h2>
            <p className="text-xs text-slate-500 mt-0.5">Search and manage listings.</p>
          </div>
          
          <div className="w-full sm:w-72 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search by Title, Code or Location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 text-white rounded-xl placeholder:text-slate-650 focus:outline-none focus:border-indigo-500 text-xs"
            />
          </div>
        </div>

        {/* Filter Badges (Removed Architecture Category Filter entirely) */}
        <div className="flex flex-wrap items-center gap-4 text-xs border-t border-slate-800 pt-4">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-medium">Status Phase:</span>
            <div className="flex bg-slate-950 p-1 border border-slate-800 rounded-lg gap-1">
              {['All', 'Upcoming', 'Ongoing', 'Completed'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                    statusFilter === status 
                      ? 'bg-slate-800 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredProjects.map((proj) => (
          <div 
            key={proj.id} 
            className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-md hover:border-slate-700/80 group transition-all flex flex-col justify-between"
          >
            {/* Project Cover Section */}
            <div className="h-44 relative overflow-hidden bg-slate-950 shrink-0">
              <img 
                src={proj.coverImage || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80'} 
                alt={proj.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 opacity-90"
              />
              
              {/* Status Badge (Removed Category/Type badge completely) */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg shadow border ${
                  proj.status === 'Completed' ? 'bg-cyan-950/90 text-cyan-400 border-cyan-800/40' :
                  proj.status === 'Ongoing' ? 'bg-indigo-950/90 text-indigo-400 border-indigo-800/40' :
                  'bg-indigo-950/90 text-indigo-400 border-indigo-800/40'
                }`}>
                  {proj.status}
                </span>
              </div>

              {/* RAJUK Approved Badge */}
              {proj.projectInfo?.rajukApproved && (
                <div className="absolute top-4 right-4 bg-indigo-500 text-slate-950 text-[9px] font-bold px-2 py-0.5 rounded flex items-center gap-1 shadow">
                  <ShieldCheck className="w-3 h-3" />
                  <span>RAJUK Approved</span>
                </div>
              )}

              {/* Project Code overlay */}
              <div className="absolute bottom-4 left-4 bg-slate-950/80 text-slate-300 text-[9px] font-mono px-2 py-0.5 rounded border border-slate-800">
                Code: {proj.projectCode}
              </div>
            </div>

            {/* Project Main Details */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors leading-tight truncate">{proj.title}</h3>
                
                <div className="flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span className="truncate">{proj.location.area}, {proj.location.city}</span>
                </div>
                
                <p className="text-xs text-slate-500 line-clamp-2 leading-normal mt-1.5 font-normal">
                  {proj.shortDescription}
                </p>
              </div>

              {/* Stats overview row */}
              <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800 text-center text-[11px]">
                <div>
                  <p className="text-[9px] text-slate-500 uppercase font-medium">Area Range</p>
                  <p className="font-bold text-slate-200 mt-0.5">{proj.overview?.size?.min} - {proj.overview?.size?.max} <span className="text-[9px] text-slate-400 font-normal">{proj.overview?.size?.unit}</span></p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-500 uppercase font-medium">Available Units</p>
                  <p className="font-bold text-indigo-400 mt-0.5">{proj.overview?.availableUnits} <span className="text-[9px] text-slate-500 font-normal">/ {proj.overview?.totalUnits}</span></p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-500 uppercase font-medium">Starting Price</p>
                  <p className="font-bold text-white mt-0.5">{formatCurrency(proj.pricing?.startingPrice)}</p>
                </div>
              </div>

              {/* Footer actions */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[9px] text-slate-500 font-mono">
                  Updated: {new Date(proj.updatedAt).toLocaleDateString()}
                </span>
                
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="p-1.5 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-lg border border-slate-700 cursor-pointer"
                    title="View Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEditProject(proj)}
                    className="p-1.5 bg-indigo-500/10 hover:bg-indigo-500 hover:text-slate-950 text-indigo-400 rounded-lg border border-indigo-500/20 cursor-pointer"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmProj(proj)}
                    className="p-1.5 bg-rose-500/10 hover:bg-rose-500 hover:text-white text-rose-400 rounded-lg border border-rose-500/20 cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <div className="col-span-2 bg-slate-900 border border-slate-800 p-10 rounded-2xl text-center">
            <p className="text-slate-400 font-medium text-xs">No project records match your search filters.</p>
          </div>
        )}
      </div>

      {/* Detailed Drill-Down Modal Overlay */}
      {selectedProject && (
        <div id="project-detail-modal" className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex justify-center items-center p-4 z-50 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-3xl rounded-2xl overflow-hidden max-h-[90vh] flex flex-col shadow-2xl animate-fade-in relative">
            
            {/* Modal Header with BACK button */}
            <div className="h-14 px-5 border-b border-slate-800 flex items-center justify-between bg-slate-950 shrink-0">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="mr-1 py-1.5 px-3 bg-slate-900 hover:bg-slate-850 text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to List</span>
                </button>
                <span className="text-[10px] font-mono bg-indigo-950 text-indigo-400 py-0.5 px-2 border border-indigo-900/60 rounded">
                  {selectedProject.projectCode}
                </span>
                <h4 className="text-xs font-bold text-white truncate max-w-xs">{selectedProject.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="p-1 text-slate-400 hover:text-white rounded"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Modal Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              
              {/* Header Cover Banner */}
              <div className="h-56 rounded-xl overflow-hidden relative border border-slate-800 bg-slate-950">
                <img 
                  src={selectedProject.coverImage} 
                  alt={selectedProject.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 block mb-1">
                      Construction Status: <strong className="text-indigo-400">{selectedProject.status}</strong>
                    </span>
                    <h3 className="text-lg font-bold text-white leading-tight">{selectedProject.title}</h3>
                  </div>
                </div>
              </div>

              {/* Grid block: description & specs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                {/* Descriptions */}
                <div className="md:col-span-2 space-y-4">
                  <div>
                    <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Description
                    </h5>
                    <p className="text-xs text-slate-300 leading-normal font-normal">{selectedProject.description}</p>
                  </div>

                  {/* Pricing Details */}
                  <div className="bg-slate-950/50 border border-slate-850 p-3.5 rounded-xl space-y-2.5">
                    <h5 className="text-[11px] font-bold text-white flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5 text-indigo-400" /> Commercial & Pricing Terms
                    </h5>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div>
                        <p className="text-[9px] text-slate-500 uppercase font-bold">Starting Price</p>
                        <p className="font-extrabold text-white mt-0.5">{formatCurrency(selectedProject.pricing?.startingPrice)}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-slate-500 uppercase font-bold">Max Valuation</p>
                        <p className="font-extrabold text-white mt-0.5">{formatCurrency(selectedProject.pricing?.maxPrice)}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-slate-500 uppercase font-bold">Booking Token</p>
                        <p className="font-bold text-indigo-400 mt-0.5">{formatCurrency(selectedProject.pricing?.bookingMoney)}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-slate-500 uppercase font-bold">Installments</p>
                        <p className="font-semibold text-slate-300 mt-0.5">
                          {selectedProject.pricing?.installmentAvailable 
                            ? `Yes (${selectedProject.pricing?.installmentDuration})` 
                            : 'No'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Features List */}
                  <div>
                    <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Amenities & Features
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.features?.map((feat, i) => (
                        <span 
                          key={i} 
                          className="text-[10px] font-medium bg-slate-800 border border-slate-750 text-slate-200 px-2 py-1 rounded flex items-center gap-1"
                        >
                          <Sparkles className="w-3 h-3 text-indigo-400 shrink-0" />
                          {feat}
                        </span>
                      ))}
                      {(!selectedProject.features || selectedProject.features.length === 0) && (
                        <p className="text-slate-500 text-xs">No amenities registered.</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Technical Specifications */}
                <div className="space-y-4">
                  {/* Location Info */}
                  <div className="bg-slate-950/50 border border-slate-850 p-3 rounded-xl space-y-2">
                    <h5 className="text-[11px] font-bold text-white flex items-center gap-1 border-b border-slate-800 pb-1.5">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400" /> Geolocation
                    </h5>
                    <div className="text-xs space-y-1 text-slate-300">
                      <p><span className="text-slate-500">Address:</span> {selectedProject.location.address}</p>
                      <p><span className="text-slate-500">Region:</span> {selectedProject.location.area}, {selectedProject.location.city}</p>
                    </div>
                  </div>

                  {/* Project Specifications */}
                  <div className="bg-slate-950/50 border border-slate-850 p-3 rounded-xl space-y-2">
                    <h5 className="text-[11px] font-bold text-white flex items-center gap-1 border-b border-slate-800 pb-1.5">
                      <Building2 className="w-3.5 h-3.5 text-indigo-400" /> Technical Info
                    </h5>
                    <div className="text-xs space-y-1.5 text-slate-300">
                      <div className="flex justify-between border-b border-slate-900 pb-1">
                        <span className="text-slate-500">Developer</span>
                        <span className="text-white font-bold">{selectedProject.projectInfo?.developer}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-1">
                        <span className="text-slate-500">Completion</span>
                        <span className="text-white font-semibold">{selectedProject.projectInfo?.completionDate}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-1">
                        <span className="text-slate-500">Land Area</span>
                        <span className="text-slate-200">{selectedProject.projectInfo?.landArea}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-1">
                        <span className="text-slate-500">Floors</span>
                        <span className="text-slate-200">{selectedProject.projectInfo?.totalFloors} floors ({selectedProject.projectInfo?.buildingHeight})</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Parking</span>
                        <span className="text-slate-200 truncate max-w-[120px]">{selectedProject.projectInfo?.parking}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gallery Section */}
              {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                <div className="space-y-2">
                  <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Property Gallery
                  </h5>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {selectedProject.gallery.map((img, i) => (
                      <div key={i} className="h-28 rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
                        <img 
                          src={img} 
                          alt={`Gallery ${i}`} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Floor Plans Section */}
              <div className="space-y-3">
                <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Architectural Floor Plans ({selectedProject.floorPlans?.length || 0})
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.floorPlans?.map((plan) => (
                    <div key={plan.id} className="bg-slate-950 border border-slate-850 p-3 rounded-xl flex gap-3">
                      <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden shrink-0">
                        <img 
                          src={plan.image} 
                          alt={plan.title} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h6 className="text-xs font-bold text-white truncate">{plan.title}</h6>
                            <span className="text-[9px] font-bold text-indigo-400 bg-indigo-950/50 px-1 py-0.5 rounded">
                              {plan.status}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            {plan.size} sqft | {plan.bedrooms} Beds | {plan.bathrooms} Baths
                          </p>
                        </div>
                        <p className="text-xs font-bold text-indigo-400 font-mono mt-1">
                          {formatCurrency(plan.price)}
                        </p>
                      </div>
                    </div>
                  ))}
                  {(!selectedProject.floorPlans || selectedProject.floorPlans.length === 0) && (
                    <p className="text-slate-500 text-xs">No floor plans added yet.</p>
                  )}
                </div>
              </div>

            </div>

            {/* Modal Footer with BACK and Edit */}
            <div className="h-14 px-5 border-t border-slate-800 bg-slate-950 flex items-center justify-between shrink-0">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Listings</span>
              </button>
              
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onEditProject(selectedProject);
                    setSelectedProject(null);
                  }}
                  className="px-3.5 py-1.5 bg-indigo-500 hover:bg-indigo-400 text-slate-950 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Edit Property
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteConfirmProj}
        title="Delete Project Listing?"
        message={`Are you sure you want to delete "${deleteConfirmProj?.title}"? All of its specifications, gallery, and data will be permanently removed.`}
        onConfirm={() => {
          onDeleteProject(deleteConfirmProj.id);
          setDeleteConfirmProj(null);
        }}
        onCancel={() => setDeleteConfirmProj(null)}
      />

    </div>
  );
}
