/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Pencil, 
  Trash2, 
  FileText, 
  Image as ImageIcon, 
  ArrowLeft, 
  UploadCloud, 
  Check, 
  Loader2, 
  Calendar, 
  X,
  Sparkles,
  ExternalLink,
  Layers,
  FileDown
} from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';


export default function LayoutDesignsTab({ 
  layouts = [], 
  onSaveLayout, 
  onDeleteLayout, 
  triggerToast 
}) {
  // Navigation states: 'list' | 'form'
  const [view, setView] = useState('list');
  const [editingLayout, setEditingLayout] = useState(null);
  const [deleteConfirmLayout, setDeleteConfirmLayout] = useState(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');

  // Upload statuses
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isUploadingPdf, setIsUploadingPdf] = useState(false);
  const [imageDragActive, setImageDragActive] = useState(false);
  const [pdfDragActive, setPdfDragActive] = useState(false);

  const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  const uploadFileToCloudinary = async (file, resourceType) => {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await res.json();

  console.log(data); // VERY IMPORTANT

  if (!res.ok) {
    throw new Error(data.error?.message || "Upload failed");
  }

  return data.secure_url;
};

  const handleImageFile = async (file) => {
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      if (triggerToast) triggerToast('Please select a valid image file (JPG, PNG, WEBP).');
      return;
    }

    setIsUploadingImage(true);
    try {
      const url = await uploadFileToCloudinary(file, "image");
      setImageUrl(url);
      if (triggerToast) triggerToast('Layout blueprint render uploaded!');
    } catch (err) {
      if (triggerToast) triggerToast(err.message || 'Image upload failed.');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handlePdfFile = async (file) => {
    if (!file) return;

    if (file.type !== 'application/pdf') {
      if (triggerToast) triggerToast('Please select a valid PDF file.');
      return;
    }

    setIsUploadingPdf(true);
    try {
      const url = await uploadFileToCloudinary(file, "raw");
      setPdfUrl(url);
      if (triggerToast) triggerToast('Architectural PDF document uploaded!');
    } catch (err) {
      if (triggerToast) triggerToast(err.message || 'PDF upload failed.');
    } finally {
      setIsUploadingPdf(false);
    }
  };

  // Enter Adding View
  const handleAddNewTrigger = () => {
    setEditingLayout(null);
    setTitle('');
    setDescription('');
    setImageUrl('');
    setPdfUrl('');
    setView('form');
  };

  // Enter Editing View
  const handleEditTrigger = (layout) => {
    setEditingLayout(layout);
    setTitle(layout.title || '');
    setDescription(layout.description || '');
    setImageUrl(layout.image || '');
    setPdfUrl(layout.pdfUrl || '');
    setView('form');
  };

  // Process Form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      if (triggerToast) triggerToast('Please enter a design layout title.');
      return;
    }
    if (!imageUrl.trim()) {
      if (triggerToast) triggerToast('Please specify a cover image URL.');
      return;
    }
    if (!pdfUrl.trim()) {
      if (triggerToast) triggerToast('Please specify a PDF link URL.');
      return;
    }

    const payload = {
      title: title.trim(),
      description: description.trim(),
      image: imageUrl.trim(),
      pdfUrl: pdfUrl.trim(),
    };

    onSaveLayout(payload, editingLayout?._id);
    setView('list');
    setEditingLayout(null);
  };

  return (
    <div id="layout-designs-root" className="space-y-6 font-sans">
      
      {/* View 1: Management list dashboard */}
      {view === 'list' && (
        <div className="space-y-6">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60 p-6 border border-slate-800 rounded-2xl">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-400" />
                <span>Page Layout Designs</span>
              </h2>
              <p className="text-xs text-slate-400 max-w-xl">
                Create and present architectural page layouts combining an image preview, detailed text descriptions, and downloadable PDF file links for clients and construction teams.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddNewTrigger}
              className="px-4 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/10 transition-all cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Create Layout Design</span>
            </button>
          </div>

          {/* Grid Layouts display */}
          {layouts.length === 0 ? (
            <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl py-20 px-4 text-center">
              <div className="w-16 h-16 bg-slate-950/80 rounded-full flex items-center justify-center border border-slate-800/80 mx-auto mb-4 text-slate-600">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-sm font-semibold text-slate-300">No Layout Designs Registered</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1.5">
                Click "Create Layout Design" above to establish your first downloadable structural blueprint and PDF attachment file!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {layouts.map((layout) => (
                <div 
                  key={layout._id}
                  className="bg-slate-900 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl overflow-hidden transition-all duration-300 group flex flex-col justify-between shadow-md"
                >
                  <div>
                    {/* Cover image preview banner */}
                    <div className="relative aspect-video bg-slate-950 overflow-hidden border-b border-slate-800">
                      {layout.image ? (
                        <img 
                          src={layout.image} 
                          alt={layout.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-700">
                          <ImageIcon className="w-8 h-8" />
                        </div>
                      )}

                      {/* PDF Available tag */}
                      <div className="absolute top-3 right-3 bg-red-500/90 backdrop-blur-md border border-red-400/30 px-2 py-0.5 rounded text-[9px] font-extrabold text-white flex items-center gap-1 uppercase tracking-wider">
                        <FileText className="w-3 h-3" />
                        <span>PDF Available</span>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-slate-600" />
                        <span>
                          {new Date(layout.createdAt).toLocaleDateString(undefined, { 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-slate-100 leading-snug group-hover:text-indigo-400 transition-colors">
                        {layout.title}
                      </h3>

                      {layout.description && (
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                          {layout.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions Column/Footer */}
                  <div className="p-5 pt-3 border-t border-slate-800/60 bg-slate-950/40 space-y-3.5">
                    
                    {/* Real Downloadable PDF link */}
                    {layout.pdfUrl && (
                      <a 
                        href={layout.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 bg-red-950/30 hover:bg-red-950/60 text-red-400 hover:text-red-300 border border-red-900/60 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                      >
                        <FileDown className="w-3.5 h-3.5 shrink-0" />
                        <span>View Architectural PDF</span>
                        <ExternalLink className="w-3 h-3 opacity-60 ml-0.5" />
                      </a>
                    )}

                    <div className="flex items-center justify-between gap-3 text-[10px] font-bold text-slate-500 font-mono">
                      <span>ID: {layout._id}</span>
                      
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleEditTrigger(layout)}
                          className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-indigo-400 rounded-lg border border-slate-800 transition-all cursor-pointer"
                          title="Edit Layout details"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmLayout(layout)}
                          className="p-2 bg-slate-900 hover:bg-red-950/50 text-slate-500 hover:text-red-400 rounded-lg border border-slate-800 hover:border-red-900 transition-all cursor-pointer"
                          title="Remove Layout Design"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* View 2: Form creator/editor */}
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
                  {editingLayout ? `Edit "${editingLayout.title}"` : 'Create Layout Design'}
                </h3>
                <p className="text-[11px] text-slate-500">
                  Establish a beautiful page template linking real blueprints with downloadable files
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Left Column: Core Fields */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Layout Title <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mechanical Vent Shaft Distribution plan"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder:text-slate-700 focus:outline-none transition-all font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Description / Story <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Provide professional notes explaining the structural measurements, design specifications, and safety guidelines shown inside this plan layout..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-slate-700 focus:outline-none transition-all leading-relaxed resize-none"
                  />
                </div>
              </div>

              {/* Right Column: Files & Uploaders */}
              <div className="space-y-4">
                
                {/* Image Section */}
                <div className="space-y-3 bg-slate-950/40 p-4 border border-slate-800/80 rounded-2xl">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    1. Cover Image Preview <span className="text-red-400">*</span>
                  </label>

                  {imageUrl ? (
                    <div className="relative aspect-video rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                      <img 
                        src={imageUrl} 
                        alt="Preview" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setImageUrl('')}
                        className="absolute top-2 right-2 p-1.5 bg-slate-950/80 text-red-400 hover:text-red-300 border border-slate-800 rounded-lg transition-colors cursor-pointer"
                        title="Remove Image"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`border-2 border-dashed rounded-xl p-6 text-center flex flex-col items-center justify-center transition-all ${
                        imageDragActive
                          ? 'border-indigo-500 bg-indigo-500/5'
                          : 'border-slate-800 hover:border-slate-700 bg-slate-950/30'
                      }`}
                      onDragEnter={(e) => { e.preventDefault(); setImageDragActive(true); }}
                      onDragOver={(e) => { e.preventDefault(); setImageDragActive(true); }}
                      onDragLeave={(e) => { e.preventDefault(); setImageDragActive(false); }}
                      onDrop={(e) => { e.preventDefault(); setImageDragActive(false); handleImageFile(e.dataTransfer.files[0]); }}
                    >
                      <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-slate-400 mb-3">
                        {isUploadingImage ? (
                          <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
                        ) : (
                          <UploadCloud className="w-6 h-6 text-indigo-500" />
                        )}
                      </div>

                      {isUploadingImage ? (
                        <p className="text-xs font-bold text-indigo-400">Uploading layout render...</p>
                      ) : (
                        <div className="space-y-1.5">
                          <p className="text-xs font-bold text-slate-300">Drag and drop your image here</p>
                          <p className="text-[10px] text-slate-500">Supports JPG, PNG, WEBP</p>
                          <div className="pt-2">
                            <input
                              type="file"
                              accept=".jpg,.jpeg,.png,.webp"
                              disabled={isUploadingImage}
                              onChange={(e) => handleImageFile(e.target.files[0])}
                              className="hidden"
                              id="layout-image-upload"
                            />
                            <label
                              htmlFor="layout-image-upload"
                              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-[10px] font-bold rounded-lg transition-all cursor-pointer inline-block"
                            >
                              Select Local File
                            </label>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* PDF Link Section */}
                <div className="space-y-3 bg-slate-950/40 p-4 border border-slate-800/80 rounded-2xl">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    2. Architectural PDF File <span className="text-red-400">*</span>
                  </label>

                  {pdfUrl ? (
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex items-center justify-between gap-3 text-xs text-slate-400">
                      <div className="flex items-center gap-2 truncate">
                        <FileText className="w-4 h-4 text-red-500 shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[11px] text-slate-300 font-semibold">PDF file attached</span>
                          <a
                            href={pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] text-indigo-400 hover:text-indigo-300 underline truncate"
                          >
                            View PDF
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPdfUrl('')}
                        className="p-1 text-slate-500 hover:text-red-400 hover:bg-slate-900 rounded-md transition-colors"
                        title="Remove PDF"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`border-2 border-dashed rounded-xl p-6 text-center flex flex-col items-center justify-center transition-all ${
                        pdfDragActive
                          ? 'border-indigo-500 bg-indigo-500/5'
                          : 'border-slate-800 hover:border-slate-700 bg-slate-950/30'
                      }`}
                      onDragEnter={(e) => { e.preventDefault(); setPdfDragActive(true); }}
                      onDragOver={(e) => { e.preventDefault(); setPdfDragActive(true); }}
                      onDragLeave={(e) => { e.preventDefault(); setPdfDragActive(false); }}
                      onDrop={(e) => { e.preventDefault(); setPdfDragActive(false); handlePdfFile(e.dataTransfer.files[0]); }}
                    >
                      <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-slate-400 mb-3">
                        {isUploadingPdf ? (
                          <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
                        ) : (
                          <FileText className="w-6 h-6 text-red-500" />
                        )}
                      </div>

                      {isUploadingPdf ? (
                        <p className="text-xs font-bold text-indigo-400">Uploading architectural PDF...</p>
                      ) : (
                        <div className="space-y-1.5">
                          <p className="text-xs font-bold text-slate-300">Drag and drop your PDF here</p>
                          <p className="text-[10px] text-slate-500">Only PDF files accepted</p>
                          <div className="pt-2">
                            <input
                              type="file"
                              accept=".pdf,application/pdf"
                              disabled={isUploadingPdf}
                              onChange={(e) => handlePdfFile(e.target.files[0])}
                              className="hidden"
                              id="layout-pdf-upload"
                            />
                            <label
                              htmlFor="layout-pdf-upload"
                              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-[10px] font-bold rounded-lg transition-all cursor-pointer inline-block"
                            >
                              Select PDF File
                            </label>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

              </div>

            </div>

            {/* Footer Buttons */}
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
                <span>{editingLayout ? 'Save Changes' : 'Publish Layout Design'}</span>
              </button>
            </div>

          </form>

        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteConfirmLayout}
        title="Delete Layout Design?"
        message={`Are you sure you want to delete "${deleteConfirmLayout?.title}"? The layout details and PDF file connection will be permanently removed.`}
        onConfirm={() => {
          onDeleteLayout(deleteConfirmLayout._id);
          setDeleteConfirmLayout(null);
        }}
        onCancel={() => setDeleteConfirmLayout(null)}
      />

    </div>
  );
}
