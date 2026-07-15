/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Pencil, 
  Trash2, 
  Image as ImageIcon, 
  ArrowLeft, 
  UploadCloud, 
  Check, 
  Loader2, 
  Images, 
  Calendar, 
  X,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';

// Preset pool of stunning architectural/interior design photos from Unsplash
const DEMO_PRESET_PHOTOS = [
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80', // Elegant Living Room
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80', // Minimalist Balcony
  'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80', // Bright Dining Area
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80', // Japandi Living Room
  'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=800&q=80', // Modern Wood Accents
  'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80', // Organic Master Suite
  'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80', // Modern Luxury Kitchen
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'  // Mediterranean Terrace
];

export default function DesignWorkTab({ 
  designs, 
  onSaveDesign, 
  onDeleteDesign,
  triggerToast 
}) {
  // State for view: 'list' | 'form'
  const [view, setView] = useState('list');
  const [editingDesign, setEditingDesign] = useState(null);
  const [deleteConfirmDesign, setDeleteConfirmDesign] = useState(null);
  const [clearConfirmActive, setClearConfirmActive] = useState(false);
  
  // Form Fields State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]);
  
  // Auxiliary uploader state
  const [newImageUrl, setNewImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Trigger Adding Mode
  const handleAddNewTrigger = () => {
    setEditingDesign(null);
    setTitle('');
    setDescription('');
    setImages([]);
    setNewImageUrl('');
    setView('form');
  };

  // Trigger Editing Mode
  const handleEditTrigger = (design) => {
    setEditingDesign(design);
    setTitle(design.title || '');
    setDescription(design.description || '');
    setImages(design.images || []);
    setNewImageUrl('');
    setView('form');
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      if (triggerToast) triggerToast('Please enter a design project title.');
      return;
    }
    if (images.length === 0) {
      if (triggerToast) triggerToast('Please add at least one project image.');
      return;
    }

    const designPayload = {
      id: editingDesign ? editingDesign.id : `design-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      images: images,
      createdAt: editingDesign ? editingDesign.createdAt : new Date().toISOString()
    };

    onSaveDesign(designPayload);
    setView('list');
    setEditingDesign(null);
  };

  // Delete a specific image from the current list
  const handleRemoveImage = (indexToRemove) => {
    setImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  // Add manually typed or pasted Image URL
  const handleAddUrl = () => {
    if (!newImageUrl.trim()) return;
    if (!newImageUrl.startsWith('http://') && !newImageUrl.startsWith('https://')) {
      if (triggerToast) triggerToast('Please enter a valid HTTP or HTTPS image URL.');
      return;
    }
    setImages(prev => [...prev, newImageUrl.trim()]);
    setNewImageUrl('');
    if (triggerToast) triggerToast('Image link added to gallery.');
  };

  // Simulate file drag & drop or selection
  const handleSimulatedUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      // Pick a random Unsplash preset image from the pool
      const unusedPresets = DEMO_PRESET_PHOTOS.filter(url => !images.includes(url));
      const chosenUrl = unusedPresets.length > 0 
        ? unusedPresets[Math.floor(Math.random() * unusedPresets.length)]
        : DEMO_PRESET_PHOTOS[Math.floor(Math.random() * DEMO_PRESET_PHOTOS.length)];

      setImages(prev => [...prev, chosenUrl]);
      setIsUploading(false);
      if (triggerToast) triggerToast('Premium architectural image uploaded successfully.');
    }, 1200);
  };

  // Handle drag events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Handle drop events
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleSimulatedUpload();
    }
  };

  return (
    <div className="space-y-6">
      
      {/* View 1: List / Grid Dashboard */}
      {view === 'list' && (
        <div className="space-y-6">
          
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60 p-6 border border-slate-800 rounded-2xl">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
                <Images className="w-5 h-5 text-indigo-400" />
                <span>Our Design Work Portfolio</span>
              </h2>
              <p className="text-xs text-slate-400 max-w-xl">
                Display and manage high-quality design sequences. Upload multiple beautiful images to showcase visual renderings, blueprint layouts, and interior concepts.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddNewTrigger}
              className="px-4 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/10 transition-all cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Create Design Post</span>
            </button>
          </div>

          {/* Design Works Portfolio Items Grid */}
          {designs.length === 0 ? (
            <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl py-20 px-4 text-center">
              <div className="w-16 h-16 bg-slate-950/80 rounded-full flex items-center justify-center border border-slate-800/80 mx-auto mb-4 text-slate-600">
                <ImageIcon className="w-7 h-7" />
              </div>
              <h3 className="text-sm font-semibold text-slate-300">No Design Portfolios Uploaded</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1.5">
                Click "Create Design Post" above to upload your first architectural display containing gorgeous multiple image sliders!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {designs.map((design) => (
                <div 
                  key={design.id}
                  className="bg-slate-900 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl overflow-hidden transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    {/* Visual Photo Stack Slider Container */}
                    <div className="relative aspect-video bg-slate-950 overflow-hidden">
                      {design.images && design.images[0] ? (
                        <img 
                          src={design.images[0]} 
                          alt={design.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-700">
                          <ImageIcon className="w-8 h-8" />
                        </div>
                      )}

                      {/* Photo counter tag */}
                      <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md border border-slate-800 px-2 py-1 rounded-lg text-[10px] font-bold text-indigo-400 flex items-center gap-1">
                        <Images className="w-3 h-3" />
                        <span>{design.images ? design.images.length : 0} {design.images?.length === 1 ? 'Photo' : 'Photos'}</span>
                      </div>
                    </div>

                    {/* Meta info & content */}
                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-slate-600" />
                        <span>{new Date(design.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                      </div>
                      
                      <h3 className="text-sm font-bold text-slate-100 leading-snug group-hover:text-indigo-400 transition-colors">
                        {design.title}
                      </h3>

                      {design.description && (
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                          {design.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Photo slider grid row preview if multiple images exist */}
                  <div className="px-5 pb-2">
                    {design.images && design.images.length > 1 && (
                      <div className="flex gap-1.5 overflow-x-auto py-1 scrollbar-none">
                        {design.images.map((img, i) => (
                          <div 
                            key={i} 
                            className="w-10 h-8 rounded-md overflow-hidden bg-slate-950 border border-slate-800/80 shrink-0"
                          >
                            <img 
                              src={img} 
                              alt="" 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Operational Footer action controls */}
                  <div className="p-5 pt-3 border-t border-slate-800/60 bg-slate-950/40 flex items-center justify-between gap-3">
                    <span className="text-[10px] font-bold text-slate-500 font-mono">
                      ID: {design.id}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleEditTrigger(design)}
                        className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-indigo-400 rounded-lg border border-slate-800 transition-all cursor-pointer"
                        title="Edit Design Details"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmDesign(design)}
                        className="p-2 bg-slate-900 hover:bg-red-950/50 text-slate-500 hover:text-red-400 rounded-lg border border-slate-800 hover:border-red-900 transition-all cursor-pointer"
                        title="Remove Design Post"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* View 2: Add / Edit Form */}
      {view === 'form' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl animate-fade-in">
          
          {/* Form Header */}
          <div className="p-6 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950/50">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setView('list')}
                className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h3 className="text-md font-bold text-slate-100">
                  {editingDesign ? `Edit "${editingDesign.title}"` : 'Create New Design Portfolio'}
                </h3>
                <p className="text-[11px] text-slate-500">
                  Fill in details, select layouts, and attach multiple gorgeous visual showcases
                </p>
              </div>
            </div>
          </div>

          {/* Form Area */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            
            {/* Title & Description Fields */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Design Project Title <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Minimalist Japandi Living Room, Brutalist Sunroom Oasis"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder:text-slate-650 focus:outline-none transition-all font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Design Description
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. A serene blend of Japanese minimalism and Scandinavian warmth..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder:text-slate-650 focus:outline-none transition-all font-medium leading-relaxed"
                />
              </div>
            </div>

            {/* Images Manager Section */}
            <div className="space-y-4 pt-4 border-t border-slate-800/60">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Attach Images & Sliders <span className="text-red-400">*</span>
                </label>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  You can specify one or multiple image paths/URLs, or use the instant drag-and-drop simulated file uploader.
                </p>
              </div>

              {/* Upload & Link Input Hub Split */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                
                {/* 1. Simulated Interactive Drag & Drop File Upload */}
                <div 
                  className={`border-2 border-dashed rounded-2xl p-6 text-center flex flex-col items-center justify-center transition-all ${
                    dragActive 
                      ? 'border-indigo-500 bg-indigo-500/5' 
                      : 'border-slate-800 hover:border-slate-700 bg-slate-950/30'
                  }`}
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                >
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-slate-400 mb-3 group-hover:text-indigo-400">
                    {isUploading ? (
                      <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
                    ) : (
                      <UploadCloud className="w-6 h-6 text-indigo-500" />
                    )}
                  </div>
                  
                  {isUploading ? (
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-indigo-400">Analyzing photo layouts...</p>
                      <p className="text-[10px] text-slate-500">Injecting premium rendering</p>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-slate-300">
                        Drag and drop your image file here
                      </p>
                      <p className="text-[10px] text-slate-500">
                        Supports JPEG, PNG, WEBP files up to 10MB
                      </p>
                      
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={handleSimulatedUpload}
                          className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-750 text-[10px] font-bold rounded-lg transition-all cursor-pointer"
                        >
                          Select Local File
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Manual URL Link Insertion */}
                <div className="bg-slate-950/30 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-slate-300">Or Paste Direct Image Link</span>
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Have images hosted online on Unsplash, Pinterest, Imgur, or cloud buckets? Simply paste the direct image path URL link address below to add it immediately.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="url"
                      placeholder="https://images.unsplash.com/photo-..."
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder:text-slate-700 focus:outline-none transition-all font-mono"
                    />
                    <button
                      type="button"
                      onClick={handleAddUrl}
                      className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-indigo-400 hover:text-indigo-300 text-xs font-bold rounded-xl border border-slate-800 hover:border-slate-750 transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Photo Link</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Connected Visual Gallery Preview */}
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Connected Image Gallery List ({images.length} {images.length === 1 ? 'image' : 'images'} added)
                  </span>
                  {images.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setClearConfirmActive(true)}
                      className="text-[10px] font-bold text-red-500 hover:text-red-400"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {images.length === 0 ? (
                  <div className="py-8 text-center bg-slate-950/20 border border-slate-850 border-dashed rounded-xl">
                    <ImageIcon className="w-6 h-6 text-slate-750 mx-auto mb-2" />
                    <span className="text-[11px] text-slate-500">Your visual gallery is currently empty. Attach images above!</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {images.map((imgUrl, index) => (
                      <div 
                        key={index}
                        className="group relative aspect-video bg-slate-950 rounded-xl overflow-hidden border border-slate-800"
                      >
                        <img 
                          src={imgUrl} 
                          alt={`Uploaded sequence ${index + 1}`} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Primary Badge */}
                        {index === 0 && (
                          <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-indigo-500 text-slate-950 rounded-md text-[8px] font-extrabold uppercase">
                            Primary
                          </div>
                        )}

                        {/* Image Index Tag */}
                        <div className="absolute bottom-1.5 left-1.5 bg-slate-950/70 border border-slate-850 px-1 rounded text-[8px] font-bold text-slate-300">
                          #{index + 1}
                        </div>

                        {/* Delete action overlay */}
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute inset-0 bg-red-950/80 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 text-red-400 cursor-pointer"
                          title="Remove Photo"
                        >
                          <X className="w-5 h-5 stroke-[2.5]" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Form Save & Cancel Triggers */}
            <div className="pt-6 border-t border-slate-800/60 flex items-center justify-end gap-3 bg-slate-950/20 p-6 -mx-6 -mb-6">
              <button
                type="button"
                onClick={() => setView('list')}
                className="px-4 py-2.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-slate-200 text-xs font-bold rounded-xl border border-slate-800 transition-all cursor-pointer"
              >
                Cancel & Back
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/10 transition-all cursor-pointer"
              >
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>{editingDesign ? 'Save Changes' : 'Publish Design Work'}</span>
              </button>
            </div>

          </form>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteConfirmDesign}
        title="Delete Design Post?"
        message={`Are you sure you want to delete "${deleteConfirmDesign?.title}" from the design work portal? This action is permanent.`}
        onConfirm={() => {
          onDeleteDesign(deleteConfirmDesign.id);
          setDeleteConfirmDesign(null);
        }}
        onCancel={() => setDeleteConfirmDesign(null)}
      />

      <ConfirmDialog
        isOpen={clearConfirmActive}
        title="Clear Photo Sequence?"
        message="Are you sure you want to clear all images from the current design layout? You will need to re-add or upload images manually."
        onConfirm={() => {
          setImages([]);
          setClearConfirmActive(false);
        }}
        onCancel={() => setClearConfirmActive(false)}
      />

    </div>
  );
}
