import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, MapPin, Building2, Trash2, Edit, Eye, X,
  ShieldCheck, Sparkles, DollarSign, ArrowLeft, Plus, AlertTriangle
} from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';
import ErrorBoundary from './ErrorBoundary';

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80';

function formatCurrency(value) {
  if (value == null || Number.isNaN(Number(value))) return 'N/A';
  const num = Number(value);
  if (num >= 10000000) return `৳ ${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `৳ ${(num / 100000).toFixed(1)} Lac`;
  return `৳ ${num.toLocaleString()}`;
}

function safeString(val, fallback = '') {
  return (val != null && typeof val === 'string') ? val : fallback;
}

function safeArray(val) {
  return Array.isArray(val) ? val : [];
}

function safeDate(val) {
  if (!val) return 'N/A';
  try {
    const d = new Date(val);
    if (isNaN(d.getTime())) return 'N/A';
    return d.toLocaleDateString();
  } catch {
    return 'N/A';
  }
}

function isValidProject(proj) {
  return proj != null && typeof proj === 'object' && (proj._id || proj.id);
}

function ProjectStatusBadge({ status }) {
  const st = safeString(status, 'Unknown');
  const style = st === 'Completed'
    ? 'bg-cyan-950/90 text-cyan-400 border-cyan-800/40'
    : 'bg-indigo-950/90 text-indigo-400 border-indigo-800/40';
  return (
    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg shadow border ${style}`}>
      {st}
    </span>
  );
}

function InvalidProjectCard({ proj, onDelete }) {
  return (
    <div className="bg-slate-900 border border-rose-800/40 rounded-2xl overflow-hidden shadow-md flex flex-col justify-between">
      <div className="h-44 bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-10 h-10 text-rose-400/60 mx-auto mb-2" />
          <p className="text-sm font-bold text-rose-400">Invalid Project</p>
          <p className="text-[10px] text-slate-500 mt-1 max-w-xs mx-auto px-4">
            This record contains invalid data. Please edit or delete it.
          </p>
        </div>
      </div>
      <div className="p-4 flex items-center justify-between">
        <span className="text-[9px] text-slate-600 font-mono truncate max-w-[200px]">
          ID: {proj?._id || proj?.id || 'N/A'}
        </span>
        <button
          type="button"
          onClick={() => onDelete(proj)}
          className="p-1.5 bg-rose-500/10 hover:bg-rose-500 hover:text-white text-rose-400 rounded-lg border border-rose-500/20 cursor-pointer"
          title="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function ProjectCard({ proj, onView, onEdit, onDelete }) {
  const title = safeString(proj?.title, 'Untitled Project');
  const coverImage = proj?.coverImage || proj?.images?.[0] || PLACEHOLDER_IMAGE;
  const status = safeString(proj?.status, 'Unknown');
  const projectCode = safeString(proj?.projectCode, 'N/A');
  const shortDesc = safeString(proj?.shortDescription, 'No description available.');
  const area = safeString(proj?.location?.area, 'Unknown');
  const city = safeString(proj?.location?.city, '');
  const locationDisplay = city ? `${area}, ${city}` : area;
  const updatedDate = safeDate(proj?.updatedAt);
  const overview = proj?.overview || {};
  const pricing = proj?.pricing || {};
  const projectInfo = proj?.projectInfo || {};
  const size = overview?.size || {};
  const isRajukApproved = !!projectInfo?.rajukApproved;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-md hover:border-slate-700/80 group transition-all flex flex-col justify-between">
      <div className="h-44 relative overflow-hidden bg-slate-950 shrink-0">
        <img
          src={coverImage}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 opacity-90"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <ProjectStatusBadge status={status} />
        </div>
        {isRajukApproved && (
          <div className="absolute top-4 right-4 bg-indigo-500 text-slate-950 text-[9px] font-bold px-2 py-0.5 rounded flex items-center gap-1 shadow">
            <ShieldCheck className="w-3 h-3" />
            <span>RAJUK Approved</span>
          </div>
        )}
        <div className="absolute bottom-4 left-4 bg-slate-950/80 text-slate-300 text-[9px] font-mono px-2 py-0.5 rounded border border-slate-800">
          Code: {projectCode}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors leading-tight truncate">{title}</h3>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="truncate">{locationDisplay}</span>
          </div>
          <p className="text-xs text-slate-500 line-clamp-2 leading-normal mt-1.5 font-normal">
            {shortDesc}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800 text-center text-[11px]">
          <div>
            <p className="text-[9px] text-slate-500 uppercase font-medium">Area Range</p>
            <p className="font-bold text-slate-200 mt-0.5">
              {size.min != null ? size.min : 'N/A'} - {size.max != null ? size.max : 'N/A'}
              {size.unit ? <span className="text-[9px] text-slate-400 font-normal"> {size.unit}</span> : null}
            </p>
          </div>
          <div>
            <p className="text-[9px] text-slate-500 uppercase font-medium">Available Units</p>
            <p className="font-bold text-indigo-400 mt-0.5">
              {overview.availableUnits != null ? overview.availableUnits : 'N/A'}
              {overview.totalUnits != null ? <span className="text-[9px] text-slate-500 font-normal"> / {overview.totalUnits}</span> : null}
            </p>
          </div>
          <div>
            <p className="text-[9px] text-slate-500 uppercase font-medium">Starting Price</p>
            <p className="font-bold text-white mt-0.5">{formatCurrency(pricing.startingPrice)}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-[9px] text-slate-500 font-mono">
            Updated: {updatedDate}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onView(proj)}
              className="p-1.5 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-lg border border-slate-700 cursor-pointer"
              title="View Details"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onEdit(proj)}
              className="p-1.5 bg-indigo-500/10 hover:bg-indigo-500 hover:text-slate-950 text-indigo-400 rounded-lg border border-indigo-500/20 cursor-pointer"
              title="Edit"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(proj)}
              className="p-1.5 bg-rose-500/10 hover:bg-rose-500 hover:text-white text-rose-400 rounded-lg border border-rose-500/20 cursor-pointer"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailModal({ project, onClose, onEdit }) {
  if (!isValidProject(project)) return null;

  const title = safeString(project?.title, 'Untitled Project');
  const coverImage = project?.coverImage || project?.images?.[0] || PLACEHOLDER_IMAGE;
  const status = safeString(project?.status, 'Unknown');
  const projectCode = safeString(project?.projectCode, 'N/A');
  const description = safeString(project?.description, 'No description available.');
  const shortDesc = safeString(project?.shortDescription, '');
  const area = safeString(project?.location?.area, 'Unknown');
  const city = safeString(project?.location?.city, '');
  const address = safeString(project?.location?.address, 'N/A');
  const locationDisplay = city ? `${area}, ${city}` : area;
  const pricing = project?.pricing || {};
  const projectInfo = project?.projectInfo || {};
  const features = safeArray(project?.features);
  const gallery = safeArray(project?.gallery);
  const floorPlans = safeArray(project?.floorPlans);

  return (
    <div id="project-detail-modal" className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex justify-center items-center p-4 z-50 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-3xl rounded-2xl overflow-hidden max-h-[90vh] flex flex-col shadow-2xl animate-fade-in relative">

        <div className="h-14 px-5 border-b border-slate-800 flex items-center justify-between bg-slate-950 shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="mr-1 py-1.5 px-3 bg-slate-900 hover:bg-slate-850 text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to List</span>
            </button>
            <span className="text-[10px] font-mono bg-indigo-950 text-indigo-400 py-0.5 px-2 border border-indigo-900/60 rounded">
              {projectCode}
            </span>
            <h4 className="text-xs font-bold text-white truncate max-w-xs">{title}</h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">

          <div className="h-56 rounded-xl overflow-hidden relative border border-slate-800 bg-slate-950">
            <img
              src={coverImage}
              alt={title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block mb-1">
                  Construction Status: <strong className="text-indigo-400">{status}</strong>
                </span>
                <h3 className="text-lg font-bold text-white leading-tight">{title}</h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <div className="md:col-span-2 space-y-4">
              <div>
                <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Description</h5>
                {shortDesc && <p className="text-xs text-slate-400 mb-2 font-normal">{shortDesc}</p>}
                <p className="text-xs text-slate-300 leading-normal font-normal">{description}</p>
              </div>

              <div className="bg-slate-950/50 border border-slate-850 p-3.5 rounded-xl space-y-2.5">
                <h5 className="text-[11px] font-bold text-white flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-indigo-400" /> Commercial & Pricing Terms
                </h5>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-bold">Starting Price</p>
                    <p className="font-extrabold text-white mt-0.5">{formatCurrency(pricing.startingPrice)}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-bold">Max Valuation</p>
                    <p className="font-extrabold text-white mt-0.5">{formatCurrency(pricing.maxPrice)}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-bold">Booking Token</p>
                    <p className="font-bold text-indigo-400 mt-0.5">{formatCurrency(pricing.bookingMoney)}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-bold">Installments</p>
                    <p className="font-semibold text-slate-300 mt-0.5">
                      {pricing.installmentAvailable
                        ? `Yes (${pricing.installmentDuration ?? 'N/A'})`
                        : 'No'}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Amenities & Features</h5>
                <div className="flex flex-wrap gap-1.5">
                  {features.length > 0 ? (
                    features.map((feat, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-medium bg-slate-800 border border-slate-750 text-slate-200 px-2 py-1 rounded flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3 text-indigo-400 shrink-0" />
                        {feat}
                      </span>
                    ))
                  ) : (
                    <p className="text-slate-500 text-xs">No amenities registered.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-950/50 border border-slate-850 p-3 rounded-xl space-y-2">
                <h5 className="text-[11px] font-bold text-white flex items-center gap-1 border-b border-slate-800 pb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-400" /> Geolocation
                </h5>
                <div className="text-xs space-y-1 text-slate-300">
                  <p><span className="text-slate-500">Address:</span> {address}</p>
                  <p><span className="text-slate-500">Region:</span> {locationDisplay}</p>
                </div>
              </div>

              <div className="bg-slate-950/50 border border-slate-850 p-3 rounded-xl space-y-2">
                <h5 className="text-[11px] font-bold text-white flex items-center gap-1 border-b border-slate-800 pb-1.5">
                  <Building2 className="w-3.5 h-3.5 text-indigo-400" /> Technical Info
                </h5>
                <div className="text-xs space-y-1.5 text-slate-300">
                  <div className="flex justify-between border-b border-slate-900 pb-1">
                    <span className="text-slate-500">Developer</span>
                    <span className="text-white font-bold">{safeString(projectInfo.developer, 'N/A')}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 pb-1">
                    <span className="text-slate-500">Completion</span>
                    <span className="text-white font-semibold">{safeString(projectInfo.completionDate, 'N/A')}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 pb-1">
                    <span className="text-slate-500">Land Area</span>
                    <span className="text-slate-200">{safeString(projectInfo.landArea, 'N/A')}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 pb-1">
                    <span className="text-slate-500">Floors</span>
                    <span className="text-slate-200">{safeString(projectInfo.totalFloors, 'N/A')}{projectInfo.buildingHeight ? ` (${projectInfo.buildingHeight})` : ''}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Parking</span>
                    <span className="text-slate-200 truncate max-w-[120px]">{safeString(projectInfo.parking, 'N/A')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {gallery.length > 0 && (
            <div className="space-y-2">
              <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Property Gallery</h5>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {gallery.map((img, i) => (
                  <div key={i} className="h-28 rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
                    <img
                      src={img || PLACEHOLDER_IMAGE}
                      alt={`Gallery ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Architectural Floor Plans ({floorPlans.length})
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {floorPlans.length > 0 ? (
                floorPlans.map((plan, i) => (
                  <div key={plan?.id || i} className="bg-slate-950 border border-slate-850 p-3 rounded-xl flex gap-3">
                    <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden shrink-0">
                      <img
                        src={plan?.image || PLACEHOLDER_IMAGE}
                        alt={safeString(plan?.title, 'Floor Plan')}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h6 className="text-xs font-bold text-white truncate">{safeString(plan?.title, 'Untitled Plan')}</h6>
                          <span className="text-[9px] font-bold text-indigo-400 bg-indigo-950/50 px-1 py-0.5 rounded">{safeString(plan?.status, 'N/A')}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {plan?.size != null ? `${plan.size} sqft` : 'N/A'} | {plan?.bedrooms != null ? `${plan.bedrooms} Beds` : 'N/A'} | {plan?.bathrooms != null ? `${plan.bathrooms} Baths` : 'N/A'}
                        </p>
                      </div>
                      <p className="text-xs font-bold text-indigo-400 font-mono mt-1">{formatCurrency(plan?.price)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-500 text-xs">No floor plans added yet.</p>
              )}
            </div>
          </div>

        </div>

        <div className="h-14 px-5 border-t border-slate-800 bg-slate-950 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Listings</span>
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => { onEdit(project); onClose(); }}
              className="px-3.5 py-1.5 bg-indigo-500 hover:bg-indigo-400 text-slate-950 text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              Edit Property
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function ProjectsListTab({
  projects, projectsLoading,
  onEditProject, onDeleteProject
}) {
  const navigate = useNavigate();
  const [searchValue, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [deleteConfirmProj, setDeleteConfirmProj] = useState(null);

  const validProjects = Array.isArray(projects) ? projects : [];

  const filteredProjects = validProjects.filter((p) =>
    statusFilter === 'All' || p?.status === statusFilter
  );

  const showEmptyState = !projectsLoading && filteredProjects.length === 0;

  return (
    <ErrorBoundary>
      <div id="projects-list-tab-root" className="space-y-6 animate-fade-in font-sans">

        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="py-1.5 px-3 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white text-xs font-semibold rounded-lg border border-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-indigo-400" />
            <span>Back to Dashboard</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/projects/new')}
            className="py-1.5 px-3.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-900/10 hover:scale-102 active:scale-98"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Project</span>
          </button>
        </div>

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
                value={searchValue}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 text-white rounded-xl placeholder:text-slate-650 focus:outline-none focus:border-indigo-500 text-xs"
              />
            </div>
          </div>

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((proj, i) => {
            if (!isValidProject(proj)) {
              console.warn('Invalid project document:', proj);
              return (
                <ErrorBoundary key={proj?._id || proj?.id || `invalid-${i}`} fallback={null}>
                  <InvalidProjectCard proj={proj} onDelete={setDeleteConfirmProj} />
                </ErrorBoundary>
              );
            }
            return (
              <ErrorBoundary key={proj._id || proj.id || i} fallback={
                <InvalidProjectCard proj={proj} onDelete={setDeleteConfirmProj} />
              }>
                <ProjectCard
                  proj={proj}
                  onView={setSelectedProject}
                  onEdit={onEditProject}
                  onDelete={setDeleteConfirmProj}
                />
              </ErrorBoundary>
            );
          })}

          {projectsLoading && (
            <div className="col-span-2 bg-slate-900 border border-slate-800 p-10 rounded-2xl text-center">
              <p className="text-slate-400 font-medium text-xs">Loading projects...</p>
            </div>
          )}

          {showEmptyState && !projectsLoading && (
            <div className="col-span-2 bg-slate-900 border border-slate-800 p-10 rounded-2xl text-center">
              <div className="max-w-sm mx-auto">
                <Building2 className="w-12 h-12 text-slate-700 mx-auto mb-3" />
                <p className="text-slate-300 font-bold text-sm">No Projects Found</p>
                <p className="text-slate-500 text-xs mt-1 mb-4">
                  {validProjects.length === 0
                    ? 'Create your first project.'
                    : 'No project records match your search filters.'}
                </p>
                {validProjects.length === 0 && (
                  <button
                    type="button"
                    onClick={() => navigate('/admin/projects/new')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-all cursor-pointer shadow-lg"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create Project</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {isValidProject(selectedProject) && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onEdit={onEditProject}
          />
        )}

        <ConfirmDialog
          isOpen={!!deleteConfirmProj}
          title="Delete Project Listing?"
          message={`Are you sure you want to delete "${deleteConfirmProj?.title || 'this project'}"? All of its specifications, gallery, and data will be permanently removed.`}
          onConfirm={() => {
            if (deleteConfirmProj?._id || deleteConfirmProj?.id) {
              onDeleteProject(deleteConfirmProj._id || deleteConfirmProj.id);
            }
            setDeleteConfirmProj(null);
          }}
          onCancel={() => setDeleteConfirmProj(null)}
        />

      </div>
    </ErrorBoundary>
  );
}
