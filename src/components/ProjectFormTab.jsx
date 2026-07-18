import React, { useState, useEffect } from 'react';
import { Home, ArrowLeft, AlertCircle, ClipboardList, BedDouble } from 'lucide-react';
import BasicInformationTab from './project-form/BasicInformationTab';
import AdditionalInformationTab from './project-form/AdditionalInformationTab';

export default function ProjectFormTab({ projectToEdit, onSave, onCancel, onBackToDashboard, isSubmitting }) {
const [activeSection, setActiveSection] = useState('basic');
const [validationError, setValidationError] = useState('');
const [title, setTitle] = useState('');
const [slug, setSlug] = useState('');
const [projectCode, setProjectCode] = useState('');
const [status, setStatus] = useState('Ongoing');
const [shortDescription, setShortDescription] = useState('');
const [description, setDescription] = useState('');
const [coverImage, setCoverImage] = useState('');
const [country, setCountry] = useState('Bangladesh');
const [city, setCity] = useState('Dhaka');
const [area, setArea] = useState('');
const [sector, setSector] = useState('');
const [road, setRoad] = useState('');
const [address, setAddress] = useState('');
const [sizeMin, setSizeMin] = useState(1200);
const [sizeMax, setSizeMax] = useState(2500);
const [sizeUnit, setSizeUnit] = useState('sqft');
const [bedroomsMin, setBedroomsMin] = useState(3);
const [bedroomsMax, setBedroomsMax] = useState(4);
const [bathroomsMin, setBathroomsMin] = useState(3);
const [bathroomsMax, setBathroomsMax] = useState(4);
const [totalUnits, setTotalUnits] = useState(24);
const [availableUnits, setAvailableUnits] = useState(12);
const [completionDate, setCompletionDate] = useState('2027-12-31');
const [developer, setDeveloper] = useState('');
const [landArea, setLandArea] = useState('');
const [buildingHeight, setBuildingHeight] = useState('G+9');
const [totalFloors, setTotalFloors] = useState(10);
const [parking, setParking] = useState('Available');
const [generator, setGenerator] = useState('24/7 Backup');
const [lift, setLift] = useState('1 Lift');
const [rajukApproved, setRajukApproved] = useState(true);
const [features, setFeatures] = useState([]);
const [newFeature, setNewFeature] = useState('');
const [floorPlans, setFloorPlans] = useState([]);
const [planTitle, setPlanTitle] = useState('');
const [planImage, setPlanImage] = useState('');
const [planSize, setPlanSize] = useState(1500);
const [planBedrooms, setPlanBedrooms] = useState(3);
const [planBathrooms, setPlanBathrooms] = useState(3);
const [planBalcony, setPlanBalcony] = useState(2);
const [planPrice, setPlanPrice] = useState(15000000);
const [planStatus, setPlanStatus] = useState('Available');
const [startingPrice, setStartingPrice] = useState(15000000);
const [maxPrice, setMaxPrice] = useState(30000000);
const [bookingMoney, setBookingMoney] = useState(1000000);
const [installmentAvailable, setInstallmentAvailable] = useState(true);
const [installmentDuration, setInstallmentDuration] = useState('36 Months');
const [gallery, setGallery] = useState([]);
const [newGalleryImage, setNewGalleryImage] = useState('');

useEffect(() => {
if (projectToEdit) {
  setTitle(projectToEdit.title || '');
  setSlug(projectToEdit.slug || '');
  setProjectCode(projectToEdit.projectCode || '');
  setStatus(projectToEdit.status || 'Ongoing');
  setShortDescription(projectToEdit.shortDescription || '');
  setDescription(projectToEdit.description || '');
  setCoverImage(projectToEdit.coverImage || '');
  setCountry(projectToEdit.location?.country || 'Bangladesh');
  setCity(projectToEdit.location?.city || 'Dhaka');
  setArea(projectToEdit.location?.area || '');
  setSector(projectToEdit.location?.sector || '');
  setRoad(projectToEdit.location?.road || '');
  setAddress(projectToEdit.location?.address || '');
  setSizeMin(projectToEdit.overview?.size?.min || 1000);
  setSizeMax(projectToEdit.overview?.size?.max || 3000);
  setSizeUnit(projectToEdit.overview?.size?.unit || 'sqft');
  setBedroomsMin(projectToEdit.overview?.bedrooms?.min || 2);
  setBedroomsMax(projectToEdit.overview?.bedrooms?.max || 5);
  setBathroomsMin(projectToEdit.overview?.bathrooms?.min || 2);
  setBathroomsMax(projectToEdit.overview?.bathrooms?.max || 5);
  setTotalUnits(projectToEdit.overview?.totalUnits || 1);
  setAvailableUnits(projectToEdit.overview?.availableUnits || 1);
  setCompletionDate(projectToEdit.projectInfo?.completionDate || '');
  setDeveloper(projectToEdit.projectInfo?.developer || '');
  setLandArea(projectToEdit.projectInfo?.landArea || '');
  setBuildingHeight(projectToEdit.projectInfo?.buildingHeight || '');
  setTotalFloors(projectToEdit.projectInfo?.totalFloors || 1);
  setParking(projectToEdit.projectInfo?.parking || '');
  setGenerator(projectToEdit.projectInfo?.generator || '');
  setLift(projectToEdit.projectInfo?.lift || '');
  setRajukApproved(projectToEdit.projectInfo?.rajukApproved !== false);
  setFeatures(projectToEdit.features || []);
  setFloorPlans(projectToEdit.floorPlans || []);
  setGallery(projectToEdit.gallery || []);
  setStartingPrice(projectToEdit.pricing?.startingPrice || 0);
  setMaxPrice(projectToEdit.pricing?.maxPrice || 0);
  setBookingMoney(projectToEdit.pricing?.bookingMoney || 0);
  setInstallmentAvailable(projectToEdit.pricing?.installmentAvailable !== false);
  setInstallmentDuration(projectToEdit.pricing?.installmentDuration || '');
} else {
  setTitle('');
  setSlug('');
  setProjectCode(`APX-${Math.floor(100 + Math.random() * 900)}`);
  setStatus('Ongoing');
  setShortDescription('');
  setDescription('');
  setCoverImage('');
  setCountry('Bangladesh');
  setCity('Dhaka');
  setArea('');
  setSector('');
  setRoad('');
  setAddress('');
  setSizeMin(1200);
  setSizeMax(2500);
  setSizeUnit('sqft');
  setBedroomsMin(3);
  setBedroomsMax(4);
  setBathroomsMin(3);
  setBathroomsMax(4);
  setTotalUnits(24);
  setAvailableUnits(12);
  setCompletionDate('2027-12-31');
  setDeveloper('');
  setLandArea('');
  setBuildingHeight('G+9');
  setTotalFloors(10);
  setParking('Available');
  setGenerator('24/7 Backup');
  setLift('1 Lift');
  setRajukApproved(true);
  setFeatures(['24/7 Security', 'Power Backup', 'Water Supply']);
  setFloorPlans([]);
  setGallery([]);
  setStartingPrice(15000000);
  setMaxPrice(30000000);
  setBookingMoney(1000000);
  setInstallmentAvailable(true);
  setInstallmentDuration('36 Months');
}
setValidationError('');
}, [projectToEdit]);
const handleTitleChange = (val) => {
setTitle(val);
const generatedSlug = val.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
setSlug(generatedSlug);
};

const addFeature = () => {
if (newFeature.trim() && !features.includes(newFeature.trim())) {
  setFeatures([...features, newFeature.trim()]);
  setNewFeature('');
}
};
const removeFeature = (idx) => {
setFeatures(features.filter((_, i) => i !== idx));
};
const handleAddGalleryImage = (base64) => {
if (base64 && !gallery.includes(base64)) {
  setGallery([...gallery, base64]);
}
};
const removeGalleryImage = (idx) => {
setGallery(gallery.filter((_, i) => i !== idx));
};
const addFloorPlan = () => {
 
if (!planTitle.trim()) { alert('Floor plan title is required.'); return; }
if (!planImage) { alert('Floor plan image upload is required.'); return; }
const newPlan = { id: `plan-${Date.now()}`, title: planTitle.trim(), image: planImage, size: planSize, bedrooms: planBedrooms, bathrooms: planBathrooms, balcony: planBalcony, price: planPrice, status: planStatus };
setFloorPlans([...floorPlans, newPlan]);
setPlanTitle(''); setPlanImage(''); setPlanSize(1500); setPlanBedrooms(3); setPlanBathrooms(3); setPlanBalcony(2); setPlanPrice(15000000); setPlanStatus('Available');

 console.log("Submit:", floorPlans);
};


const removeFloorPlan = (id) => {
setFloorPlans(floorPlans.filter((p) => p.id !== id));
};
const handleSubmit = (e) => {
e.preventDefault();
setValidationError('');

if (!title.trim() || !projectCode.trim() || !area.trim() || !developer.trim()) {
  setValidationError('Please complete all mandatory fields: Title, Project Code, Area, and Developer.');
  setActiveSection('basic');
  return;
}

const payload = {
  id: projectToEdit ? projectToEdit.id : `proj-${Date.now()}`,
  title: title.trim(),
  slug: slug || 'unnamed-project',
  projectCode: projectCode.trim().toUpperCase(),
  status,
  shortDescription: shortDescription.trim() || `Modern development in ${area}.`,
  description: description.trim() || `Comprehensive listing in the region of ${area}.`,
  location: {
    country,
    city,
    area: area.trim(),
    sector: sector.trim(),
    road: road.trim(),
    address: address.trim() || `${area}, ${city}`,
  },
  coverImage: coverImage || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
  gallery,
  overview: {
    size: {
      min: Number(sizeMin),
      max: Number(sizeMax),
      unit: sizeUnit || 'sqft',
    },
    bedrooms: {
      min: Number(bedroomsMin),
      max: Number(bedroomsMax),
    },
    bathrooms: {
      min: Number(bathroomsMin),
      max: Number(bathroomsMax),
    },
    totalUnits: Number(totalUnits),
    availableUnits: Number(availableUnits),
  },
  projectInfo: {
    completionDate,
    developer: developer.trim(),
    landArea: landArea.trim() || 'Not Specified',
    buildingHeight: buildingHeight.trim() || 'Not Specified',
    totalFloors: Number(totalFloors),
    parking: parking.trim() || 'Available',
    generator: generator.trim() || 'Backup Generator',
    lift: lift.trim() || 'Transit Lift',
    rajukApproved,
  },
  features,
  floorPlans,
  pricing: {
    startingPrice: Number(startingPrice),
    maxPrice: Number(maxPrice),
    bookingMoney: Number(bookingMoney),
    installmentAvailable,
    installmentDuration: installmentAvailable ? installmentDuration.trim() : 'N/A',
  },
  createdAt: projectToEdit ? projectToEdit.createdAt : new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
// console.log(payload.floorPlans);
onSave(payload);
};

return (
<div id="project-form-container" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:p-8 shadow-xl animate-fade-in font-sans">
  <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800 pb-5 mb-6 gap-4">
    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="py-1.5 px-3 bg-slate-950 hover:bg-slate-900 text-slate-300 text-xs font-semibold rounded-lg border border-slate-850 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-indigo-400" />
          <span>Back to Dashboard</span>
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="py-1.5 px-3 bg-slate-850 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects</span>
        </button>
      </div>
      <div>
        <h2 className="text-base font-bold text-white flex items-center gap-2 leading-none">
          <Home className="w-4.5 h-4.5 text-indigo-400" />
          {projectToEdit ? `Edit: ${projectToEdit.title}` : 'Register New Project'}
        </h2>
        <p className="text-[11px] text-slate-500 mt-1">Provide project description, coordinates, layouts, and features.</p>
      </div>
    </div>
    <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
      <button
        type="button"
        onClick={onCancel}
        className="text-xs bg-slate-850 hover:bg-slate-800 text-slate-400 py-1.5 px-3.5 rounded-lg border border-slate-800 transition-colors cursor-pointer"
      >
        Cancel
      </button>
    </div>
  </div>
  {validationError && (
    <div className="mb-6 p-4 bg-red-950/40 border border-red-800 text-red-300 rounded-xl text-xs flex gap-2 items-start">
      <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
      <div>
        <span className="font-bold">Validation Issue:</span>
        <p>{validationError}</p>
      </div>
    </div>
  )}
  <div className="flex border-b border-slate-800 pb-3 gap-2 overflow-x-auto text-xs font-bold mb-6 scrollbar-none">
    {[
      { id: 'basic', label: '1. Basic Information', icon: ClipboardList },
      { id: 'additional', label: '2. Additional Information', icon: BedDouble },
    ].map((tab) => {
      const Icon = tab.icon;
      const isSelected = activeSection === tab.id;
      return (
        <button
          key={tab.id}
          type="button"
          onClick={() => setActiveSection(tab.id)}
          className={`flex items-center gap-1.5 py-1.5 px-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
            isSelected 
              ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
              : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <Icon className="w-4 h-4" />
          <span>{tab.label}</span>
        </button>
      );
    })}
  </div>
  <form onSubmit={handleSubmit} className="space-y-6">
    {activeSection === 'basic' && <BasicInformationTab {...{title, setTitle: handleTitleChange, slug, setSlug, projectCode, setProjectCode, status, setStatus, shortDescription, setShortDescription, description, setDescription, coverImage, setCoverImage, country, setCountry, city, setCity, area, setArea, sector, setSector, road, setRoad, address, setAddress, sizeMin, setSizeMin, sizeMax, setSizeMax, sizeUnit, setSizeUnit, bedroomsMin, setBedroomsMin, bedroomsMax, setBedroomsMax, bathroomsMin, setBathroomsMin, bathroomsMax, setBathroomsMax, totalUnits, setTotalUnits, availableUnits, setAvailableUnits, completionDate, setCompletionDate, developer, setDeveloper, landArea, setLandArea, buildingHeight, setBuildingHeight, totalFloors, setTotalFloors, parking, setParking, generator, setGenerator, lift, setLift, rajukApproved, setRajukApproved, features, newFeature, setNewFeature, addFeature, removeFeature, floorPlans, planTitle, setPlanTitle, planImage, setPlanImage, planSize, setPlanSize, planBedrooms, setPlanBedrooms, planBathrooms, setPlanBathrooms, planBalcony, setPlanBalcony, planPrice, setPlanPrice, planStatus, setPlanStatus, addFloorPlan, removeFloorPlan, gallery, newGalleryImage, handleAddGalleryImage, setNewGalleryImage, removeGalleryImage, startingPrice, setStartingPrice, maxPrice, setMaxPrice, bookingMoney, setBookingMoney, installmentAvailable, setInstallmentAvailable, installmentDuration, setInstallmentDuration}} />}
    {activeSection === 'additional' && <AdditionalInformationTab {...{title, setTitle: handleTitleChange, slug, setSlug, projectCode, setProjectCode, status, setStatus, shortDescription, setShortDescription, description, setDescription, coverImage, setCoverImage, country, setCountry, city, setCity, area, setArea, sector, setSector, road, setRoad, address, setAddress, sizeMin, setSizeMin, sizeMax, setSizeMax, sizeUnit, setSizeUnit, bedroomsMin, setBedroomsMin, bedroomsMax, setBedroomsMax, bathroomsMin, setBathroomsMin, bathroomsMax, setBathroomsMax, totalUnits, setTotalUnits, availableUnits, setAvailableUnits, completionDate, setCompletionDate, developer, setDeveloper, landArea, setLandArea, buildingHeight, setBuildingHeight, totalFloors, setTotalFloors, parking, setParking, generator, setGenerator, lift, setLift, rajukApproved, setRajukApproved, features, newFeature, setNewFeature, addFeature, removeFeature, floorPlans, planTitle, setPlanTitle, planImage, setPlanImage, planSize, setPlanSize, planBedrooms, setPlanBedrooms, planBathrooms, setPlanBathrooms, planBalcony, setPlanBalcony, planPrice, setPlanPrice, planStatus, setPlanStatus, addFloorPlan, removeFloorPlan, gallery, newGalleryImage, handleAddGalleryImage, setNewGalleryImage, removeGalleryImage, startingPrice, setStartingPrice, maxPrice, setMaxPrice, bookingMoney, setBookingMoney, installmentAvailable, setInstallmentAvailable, installmentDuration, setInstallmentDuration}} />}
    <div className="flex items-center justify-between border-t border-slate-800 pt-5 mt-8">
      <button
        type="button"
        onClick={onCancel}
        className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 text-xs font-semibold rounded-lg border border-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Projects</span>
      </button>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold rounded-lg border border-slate-800 transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className={`px-5 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
            isSubmitting
              ? 'bg-indigo-500/50 text-slate-950 cursor-not-allowed'
              : 'bg-indigo-500 hover:bg-indigo-400 text-slate-950'
          }`}
        >
          {isSubmitting ? 'Saving...' : 'Save Listing'}
        </button>
      </div>
    </div>
  </form>
</div>
);
}
