/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Home, MapPin, DollarSign, Image, ClipboardList, BedDouble, AlertCircle, ArrowLeft, Sparkles } from 'lucide-react';

// Custom file uploader component supporting drag-and-drop & manual click selection
function FileUploader({ label, value, onChange, id }) {
  const [dragging, setDragging] = useState(false);

  const handleFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      onChange(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-slate-300 text-xs font-semibold">{label}</label>
      <div 
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
        className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center transition-colors text-center relative min-h-[96px] ${
          dragging ? 'border-indigo-500 bg-indigo-950/10' : 'border-slate-850 bg-slate-950 hover:bg-slate-900/50'
        }`}
      >
        <input 
          type="file" 
          accept="image/*" 
          id={id}
          onChange={(e) => handleFile(e.target.files[0])} 
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
        />
        
        {value ? (
          <div className="flex items-center gap-3 w-full relative z-20">
            <img src={value} alt="Preview" className="w-12 h-12 object-cover rounded-lg border border-slate-800" />
            <div className="text-left min-w-0 flex-1">
              <p className="text-[10px] text-indigo-400 font-bold uppercase font-mono">Image Loaded</p>
              <p className="text-[9px] text-slate-500 truncate font-mono">Base64 file string</p>
              <button 
                type="button" 
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); onChange(''); }}
                className="text-[9px] text-rose-400 font-bold hover:underline mt-1 cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-1 select-none pointer-events-none">
            <p className="text-xs text-slate-400 font-semibold">Drag & Drop Image Here</p>
            <p className="text-[10px] text-slate-600 font-medium">or click to upload file</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectFormTab({ projectToEdit, onSave, onCancel, onBackToDashboard }) {
  const [activeSection, setActiveSection] = useState('essential');
  const [validationError, setValidationError] = useState('');

  // Basic Form State (Removed Architecture Category/Type)
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [projectCode, setProjectCode] = useState('');
  const [status, setStatus] = useState('Ongoing');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  
  // Location Info
  const [country, setCountry] = useState('Bangladesh');
  const [city, setCity] = useState('Dhaka');
  const [area, setArea] = useState('');
  const [sector, setSector] = useState('');
  const [road, setRoad] = useState('');
  const [address, setAddress] = useState('');

  // Size and capacity specs
  const [sizeMin, setSizeMin] = useState(1200);
  const [sizeMax, setSizeMax] = useState(2500);
  const [sizeUnit, setSizeUnit] = useState('sqft');
  const [bedroomsMin, setBedroomsMin] = useState(3);
  const [bedroomsMax, setBedroomsMax] = useState(4);
  const [bathroomsMin, setBathroomsMin] = useState(3);
  const [bathroomsMax, setBathroomsMax] = useState(4);
  const [totalUnits, setTotalUnits] = useState(24);
  const [availableUnits, setAvailableUnits] = useState(12);

  // Technical Specs
  const [completionDate, setCompletionDate] = useState('2027-12-31');
  const [developer, setDeveloper] = useState('');
  const [landArea, setLandArea] = useState('');
  const [buildingHeight, setBuildingHeight] = useState('G+9');
  const [totalFloors, setTotalFloors] = useState(10);
  const [parking, setParking] = useState('Available');
  const [generator, setGenerator] = useState('24/7 Backup');
  const [lift, setLift] = useState('1 Lift');
  const [rajukApproved, setRajukApproved] = useState(true);

  // Features
  const [features, setFeatures] = useState([]);
  const [newFeature, setNewFeature] = useState('');

  // Floor Plans
  const [floorPlans, setFloorPlans] = useState([]);
  // Individual floor plan form state
  const [planTitle, setPlanTitle] = useState('');
  const [planImage, setPlanImage] = useState('');
  const [planSize, setPlanSize] = useState(1500);
  const [planBedrooms, setPlanBedrooms] = useState(3);
  const [planBathrooms, setPlanBathrooms] = useState(3);
  const [planBalcony, setPlanBalcony] = useState(2);
  const [planPrice, setPlanPrice] = useState(15000000);
  const [planStatus, setPlanStatus] = useState('Available');

  // Financials
  const [startingPrice, setStartingPrice] = useState(15000000);
  const [maxPrice, setMaxPrice] = useState(30000000);
  const [bookingMoney, setBookingMoney] = useState(1000000);
  const [installmentAvailable, setInstallmentAvailable] = useState(true);
  const [installmentDuration, setInstallmentDuration] = useState('36 Months');

  // Gallery (Array of images)
  const [gallery, setGallery] = useState([]);
  const [newGalleryImage, setNewGalleryImage] = useState('');

  // Sync state on load or change edit target
  useEffect(() => {
    if (projectToEdit) {
      setTitle(projectToEdit.title || '');
      setSlug(projectToEdit.slug || '');
      setProjectCode(projectToEdit.projectCode || '');
      setStatus(projectToEdit.status || 'Ongoing');
      setShortDescription(projectToEdit.shortDescription || '');
      setDescription(projectToEdit.description || '');
      setCoverImage(projectToEdit.coverImage || '');
      
      // Location
      setCountry(projectToEdit.location?.country || 'Bangladesh');
      setCity(projectToEdit.location?.city || 'Dhaka');
      setArea(projectToEdit.location?.area || '');
      setSector(projectToEdit.location?.sector || '');
      setRoad(projectToEdit.location?.road || '');
      setAddress(projectToEdit.location?.address || '');

      // Stats specs
      setSizeMin(projectToEdit.overview?.size?.min || 1000);
      setSizeMax(projectToEdit.overview?.size?.max || 3000);
      setSizeUnit(projectToEdit.overview?.size?.unit || 'sqft');
      setBedroomsMin(projectToEdit.overview?.bedrooms?.min || 2);
      setBedroomsMax(projectToEdit.overview?.bedrooms?.max || 5);
      setBathroomsMin(projectToEdit.overview?.bathrooms?.min || 2);
      setBathroomsMax(projectToEdit.overview?.bathrooms?.max || 5);
      setTotalUnits(projectToEdit.overview?.totalUnits || 1);
      setAvailableUnits(projectToEdit.overview?.availableUnits || 1);

      // Technical info
      setCompletionDate(projectToEdit.projectInfo?.completionDate || '');
      setDeveloper(projectToEdit.projectInfo?.developer || '');
      setLandArea(projectToEdit.projectInfo?.landArea || '');
      setBuildingHeight(projectToEdit.projectInfo?.buildingHeight || '');
      setTotalFloors(projectToEdit.projectInfo?.totalFloors || 1);
      setParking(projectToEdit.projectInfo?.parking || '');
      setGenerator(projectToEdit.projectInfo?.generator || '');
      setLift(projectToEdit.projectInfo?.lift || '');
      setRajukApproved(projectToEdit.projectInfo?.rajukApproved !== false);

      // Arrays
      setFeatures(projectToEdit.features || []);
      setFloorPlans(projectToEdit.floorPlans || []);
      setGallery(projectToEdit.gallery || []);

      // Financials
      setStartingPrice(projectToEdit.pricing?.startingPrice || 0);
      setMaxPrice(projectToEdit.pricing?.maxPrice || 0);
      setBookingMoney(projectToEdit.pricing?.bookingMoney || 0);
      setInstallmentAvailable(projectToEdit.pricing?.installmentAvailable !== false);
      setInstallmentDuration(projectToEdit.pricing?.installmentDuration || '');
    } else {
      // Clear form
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

  // Handle auto slug creation from Title
  const handleTitleChange = (val) => {
    setTitle(val);
    const generatedSlug = val
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    setSlug(generatedSlug);
  };

  // Add feature helper
  const addFeature = () => {
    if (newFeature.trim() && !features.includes(newFeature.trim())) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature('');
    }
  };

  const removeFeature = (idx) => {
    setFeatures(features.filter((_, i) => i !== idx));
  };

  // Gallery uploader helper
  const handleAddGalleryImage = (base64) => {
    if (base64 && !gallery.includes(base64)) {
      setGallery([...gallery, base64]);
    }
  };

  const removeGalleryImage = (idx) => {
    setGallery(gallery.filter((_, i) => i !== idx));
  };

  // Floor plan adder helper
  const addFloorPlan = () => {
    if (!planTitle.trim()) {
      alert('Floor plan title is required.');
      return;
    }
    if (!planImage) {
      alert('Floor plan image upload is required.');
      return;
    }

    const newPlan = {
      id: `plan-${Date.now()}`,
      title: planTitle.trim(),
      image: planImage,
      size: planSize,
      bedrooms: planBedrooms,
      bathrooms: planBathrooms,
      balcony: planBalcony,
      price: planPrice,
      status: planStatus,
    };

    setFloorPlans([...floorPlans, newPlan]);
    // reset floor plan fields
    setPlanTitle('');
    setPlanImage('');
    setPlanSize(1500);
    setPlanBedrooms(3);
    setPlanBathrooms(3);
    setPlanBalcony(2);
    setPlanPrice(15000000);
    setPlanStatus('Available');
  };

  const removeFloorPlan = (id) => {
    setFloorPlans(floorPlans.filter((p) => p.id !== id));
  };

  // Handle save
  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (!title.trim() || !projectCode.trim() || !area.trim() || !developer.trim()) {
      setValidationError('Please complete all mandatory fields: Title, Project Code, Area, and Developer.');
      setActiveSection('essential');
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

    onSave(payload);
  };

  return (
    <div id="project-form-container" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:p-8 shadow-xl animate-fade-in font-sans">
      
      {/* Form Title Banner with Back Buttons */}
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

      {/* Segment tabs */}
      <div className="flex border-b border-slate-800 pb-3 gap-2 overflow-x-auto text-xs font-bold mb-6 scrollbar-none">
        {[
          { id: 'essential', label: '1. Essential Details', icon: ClipboardList },
          { id: 'extra', label: '2. Plans, Gallery & Specs (Optional)', icon: BedDouble },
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

      {/* Main Admin Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* SECTION 1: ESSENTIAL DETAILS */}
        {activeSection === 'essential' && (
          <div className="space-y-6 animate-fade-in">
            {/* Core Project Details Panel */}
            <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
                <ClipboardList className="w-4 h-4 text-indigo-500" />
                <span>1. Core Project Details</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="md:col-span-2">
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Project Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lakeside Majestic Towers"
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Project Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. LMT-404"
                    value={projectCode}
                    onChange={(e) => setProjectCode(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Construction Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs cursor-pointer"
                  >
                    <option value="Upcoming">Upcoming</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Developer *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Holdings"
                    value={developer}
                    onChange={(e) => setDeveloper(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Slug (Auto-generated)</label>
                  <input
                    type="text"
                    placeholder="lakeside-majestic-towers"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950/50 border border-slate-850 text-slate-400 rounded-xl focus:outline-none text-xs font-mono"
                    readOnly
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Starting Price (BDT) *</label>
                  <input
                    type="number"
                    value={startingPrice}
                    onChange={(e) => setStartingPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-indigo-400 font-bold rounded-xl focus:outline-none text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Max Price (BDT)</label>
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Location Panel */}
            <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
                <MapPin className="w-4 h-4 text-indigo-500" />
                <span>2. Location Parameters</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Area / Neighbourhood *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gulshan"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Full Specific Address</label>
                  <input
                    type="text"
                    placeholder="e.g. House 45, Road 11, Gulshan 2, Dhaka"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Sector (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Sector 2"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Road (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Road 11"
                    value={road}
                    onChange={(e) => setRoad(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Country</label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Core Specifications Panel */}
            <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
                <DollarSign className="w-4 h-4 text-indigo-500" />
                <span>3. Property Overview Specs</span>
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Min Area Size</label>
                  <input
                    type="number"
                    value={sizeMin}
                    onChange={(e) => setSizeMin(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Max Area Size</label>
                  <input
                    type="number"
                    value={sizeMax}
                    onChange={(e) => setSizeMax(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Min Bedrooms</label>
                  <input
                    type="number"
                    value={bedroomsMin}
                    onChange={(e) => setBedroomsMin(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Max Bedrooms</label>
                  <input
                    type="number"
                    value={bedroomsMax}
                    onChange={(e) => setBedroomsMax(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Media & Summary Panel */}
            <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
                <Image className="w-4 h-4 text-indigo-500" />
                <span>4. Media & Summaries</span>
              </h3>

              <div>
                <label className="block text-slate-300 text-xs font-semibold mb-1.5">Short Brief Summary</label>
                <input
                  type="text"
                  placeholder="High-rise signature suites overlooking the park."
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-300 text-xs font-semibold mb-1.5">Full Detailed Description</label>
                <textarea
                  rows={4}
                  placeholder="Detailed property layout, specs, construction milestones..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs leading-normal"
                />
              </div>

              <FileUploader 
                label="Cover Image *" 
                value={coverImage} 
                onChange={setCoverImage} 
                id="coverImage-file-input" 
              />
            </div>
          </div>
        )}

        {/* SECTION 2: PLANS, GALLERY & SPECS */}
        {activeSection === 'extra' && (
          <div className="space-y-6 animate-fade-in">
            
            {/* Gallery Images Uploader */}
            <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
                <Image className="w-4 h-4 text-indigo-500" />
                <span>1. Portfolio Assets Gallery</span>
              </h3>
              <p className="text-[11px] text-slate-400">Upload multiple high-fidelity photos to show off the visual aesthetic of your property.</p>
              
              <FileUploader 
                label="Add Image File to Gallery" 
                value={newGalleryImage} 
                onChange={(base64) => {
                  if (base64) {
                    handleAddGalleryImage(base64);
                    setNewGalleryImage(''); 
                  }
                }} 
                id="gallery-file-input" 
              />

              {/* Gallery Image previews */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/40 border border-slate-850 p-3 rounded-xl">
                {gallery.map((url, idx) => (
                  <div key={idx} className="h-20 rounded-lg overflow-hidden border border-slate-800 bg-slate-950 relative group">
                    <img 
                      src={url} 
                      alt={`Gallery ${idx}`} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => removeGalleryImage(idx)}
                        className="p-1 bg-red-650 hover:bg-red-500 text-white rounded transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                {gallery.length === 0 && (
                  <p className="text-slate-600 text-xs py-2 col-span-4 pl-1">No custom gallery assets added yet.</p>
                )}
              </div>
            </div>

            {/* Floor Plan Creator */}
            <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
                <BedDouble className="w-4 h-4 text-indigo-500" />
                <span>2. Floor Plan Configurations</span>
              </h3>
              <p className="text-[11px] text-slate-400">Add detailed floor maps and specific layout configurations (e.g., Duplex, Studio, Penthouse).</p>

              <div className="bg-slate-950/50 border border-slate-850 p-4 rounded-xl space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Suite / Plan Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Type A Premium"
                      value={planTitle}
                      onChange={(e) => setPlanTitle(e.target.value)}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Size (sqft)</label>
                    <input
                      type="number"
                      value={planSize}
                      onChange={(e) => setPlanSize(Number(e.target.value))}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Price (BDT)</label>
                    <input
                      type="number"
                      value={planPrice}
                      onChange={(e) => setPlanPrice(Number(e.target.value))}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Bedrooms</label>
                    <input
                      type="number"
                      value={planBedrooms}
                      onChange={(e) => setPlanBedrooms(Number(e.target.value))}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Bathrooms</label>
                    <input
                      type="number"
                      value={planBathrooms}
                      onChange={(e) => setPlanBathrooms(Number(e.target.value))}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Balcony</label>
                    <input
                      type="number"
                      value={planBalcony}
                      onChange={(e) => setPlanBalcony(Number(e.target.value))}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Availability Status</label>
                    <select
                      value={planStatus}
                      onChange={(e) => setPlanStatus(e.target.value)}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs cursor-pointer"
                    >
                      <option value="Available">Available</option>
                      <option value="Reserved">Reserved</option>
                      <option value="Sold">Sold</option>
                    </select>
                  </div>
                </div>

                <FileUploader 
                  label="Floor Plan Image (Upload Layout Photo) *" 
                  value={planImage} 
                  onChange={setPlanImage} 
                  id="planImage-file-input" 
                />

                <button
                  type="button"
                  onClick={addFloorPlan}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-750 text-indigo-400 text-xs font-bold rounded-lg border border-slate-700 transition-colors cursor-pointer"
                >
                  + Add Plan to Listing Registry
                </button>
              </div>

              {/* List of current floor plans */}
              <div className="space-y-2.5">
                {floorPlans.map((plan) => (
                  <div key={plan.id} className="flex items-center justify-between p-3 bg-slate-950/40 border border-slate-850 rounded-xl">
                    <div className="flex items-center gap-3 min-w-0">
                      {plan.image && (
                        <img src={plan.image} alt={plan.title} className="w-10 h-10 object-cover rounded border border-slate-800 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <h6 className="text-xs font-bold text-slate-200 truncate">{plan.title}</h6>
                        <p className="text-[10px] text-slate-500">
                          {plan.size} sqft | {plan.bedrooms} beds | {plan.bathrooms} baths | {plan.status}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFloorPlan(plan.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {floorPlans.length === 0 && (
                  <p className="text-slate-650 text-xs pl-1">No structural floor plans configured yet.</p>
                )}
              </div>
            </div>

            {/* Custom Amenities Features list */}
            <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
                <Plus className="w-4 h-4 text-indigo-500" />
                <span>3. Amenities & Features</span>
              </h3>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Rooftop Swimming Pool"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addFeature();
                    }
                  }}
                  className="flex-1 px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
                />
                <button
                  type="button"
                  onClick={addFeature}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-indigo-400 font-bold text-xs rounded-xl border border-slate-700 transition-colors cursor-pointer"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2 bg-slate-950/50 border border-slate-850 p-3 rounded-xl min-h-[48px] items-center">
                {features.map((feat, idx) => (
                  <span 
                    key={idx} 
                    className="text-[10px] font-bold bg-slate-800 text-slate-200 pl-2.5 pr-1.5 py-1 rounded-lg flex items-center gap-1 border border-slate-750"
                  >
                    <span>{feat}</span>
                    <button
                      type="button"
                      onClick={() => removeFeature(idx)}
                      className="p-0.5 text-slate-400 hover:text-red-400 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
                {features.length === 0 && (
                  <p className="text-slate-650 text-xs">No amenities added.</p>
                )}
              </div>
            </div>

            {/* Additional Specifications Panel */}
            <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
                <MapPin className="w-4 h-4 text-indigo-500" />
                <span>4. Additional Specifications & Installments</span>
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Bathrooms Min</label>
                  <input
                    type="number"
                    value={bathroomsMin}
                    onChange={(e) => setBathroomsMin(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Bathrooms Max</label>
                  <input
                    type="number"
                    value={bathroomsMax}
                    onChange={(e) => setBathroomsMax(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Total Units</label>
                  <input
                    type="number"
                    value={totalUnits}
                    onChange={(e) => setTotalUnits(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Available Unsold</label>
                  <input
                    type="number"
                    value={availableUnits}
                    onChange={(e) => setAvailableUnits(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Completion Date</label>
                  <input
                    type="date"
                    value={completionDate}
                    onChange={(e) => setCompletionDate(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Total Land Area</label>
                  <input
                    type="text"
                    placeholder="e.g. 12 Katha"
                    value={landArea}
                    onChange={(e) => setLandArea(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Building Height (e.g. G+9)</label>
                  <input
                    type="text"
                    value={buildingHeight}
                    onChange={(e) => setBuildingHeight(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Total Floors</label>
                  <input
                    type="number"
                    value={totalFloors}
                    onChange={(e) => setTotalFloors(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Parking Arrangement</label>
                  <input
                    type="text"
                    value={parking}
                    onChange={(e) => setParking(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Booking Money (BDT)</label>
                  <input
                    type="number"
                    value={bookingMoney}
                    onChange={(e) => setBookingMoney(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Installment Scheduling?</label>
                  <div className="flex items-center h-9">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={installmentAvailable}
                        onChange={(e) => setInstallmentAvailable(e.target.checked)}
                        className="w-4 h-4 rounded text-indigo-500 bg-slate-950 border-slate-800"
                      />
                      <span className="text-xs text-slate-300 font-semibold">Enable payment schedules</span>
                    </label>
                  </div>
                </div>

                {installmentAvailable && (
                  <div>
                    <label className="block text-slate-300 text-xs font-semibold mb-1.5">Installment Duration</label>
                    <input
                      type="text"
                      placeholder="e.g. 36 Months"
                      value={installmentDuration}
                      onChange={(e) => setInstallmentDuration(e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">RAJUK Approved?</label>
                  <div className="flex items-center h-9">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rajukApproved}
                        onChange={(e) => setRajukApproved(e.target.checked)}
                        className="w-4 h-4 rounded text-indigo-500 bg-slate-950 border-slate-800"
                      />
                      <span className="text-xs text-slate-300">Yes</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Power Generator</label>
                  <input
                    type="text"
                    value={generator}
                    onChange={(e) => setGenerator(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1.5">Elevator Lift</label>
                  <input
                    type="text"
                    value={lift}
                    onChange={(e) => setLift(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Form controls with back and save buttons */}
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
              className="px-5 py-2 bg-indigo-500 hover:bg-indigo-400 text-slate-950 text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              Save Listing
            </button>
          </div>
        </div>

      </form>
    </div>
  );
}
