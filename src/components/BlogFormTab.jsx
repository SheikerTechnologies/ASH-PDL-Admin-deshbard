/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  X, 
  Plus, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Heading, 
  AlignLeft, 
  Image as ImageIcon, 
  List, 
  Quote, 
  Minus, 
  Layers, 
  BookOpen, 
  CheckCircle,
  Eye,
  FileText,
  Upload,
  Calendar,
  Sparkles,
  ChevronRight,
  Settings,
  Grid,
  Globe,
  ArrowLeft
} from 'lucide-react';
import { uploadImage } from '../api/upload';

export default function BlogFormTab({ blogToEdit, onSave, onCancel, onBackToDashboard }) {
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    thumbnail: '',
    author: '',
    excerpt: '',
    category: '',
    readTime: '',
    tags: [],
    featured: false,
    status: 'Draft',
    publishDate: '',
    content: [],
    seo: {
      metaTitle: '',
      metaDescription: '',
      keywords: '',
      canonical: '',
      ogImage: '',
      robots: 'index,follow'
    }
  });

  const [newTag, setNewTag] = useState('');
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'builder'
  const [imageType, setImageType] = useState('url'); // 'url' | 'upload'
  const [isUploading, setIsUploading] = useState(false);

  // Normalize author/thumbnail to support both string and object formats
  const normalizeBlog = (blog) => ({
    ...blog,
    author: typeof blog.author === 'string' ? { name: blog.author, avatar: '', designation: '' } : blog.author || '',
    thumbnail: typeof blog.thumbnail === 'string' ? { url: blog.thumbnail, alt: '' } : blog.thumbnail || '',
    excerpt: blog.excerpt || '',
    category: blog.category || '',
    readTime: blog.readTime || '',
    tags: blog.tags || [],
    content: blog.content || [],
    seo: blog.seo || { metaTitle: '', metaDescription: '', keywords: '', canonical: '', ogImage: '', robots: 'index,follow' }
  });

  // Load blog to edit if present
  useEffect(() => {
    if (blogToEdit) {
      setFormData(normalizeBlog(blogToEdit));
    } else {
      // Default structure
      setFormData({
        title: '',
        slug: '',
        thumbnail: '',
        author: '',
        excerpt: '',
        category: '',
        readTime: '',
        tags: [],
        featured: false,
        status: 'Draft',
        publishDate: '',
        content: [
          { type: 'heading', text: '' },
          { type: 'paragraph', text: '' }
        ],
        seo: {
          metaTitle: '',
          metaDescription: '',
          keywords: '',
          canonical: '',
          ogImage: '',
          robots: 'index,follow'
        }
      });
    }
    setActiveTab('details');
  }, [blogToEdit]);

  // Handle title change and slug generation
  const handleTitleChange = (e) => {
    const val = e.target.value;
    const generatedSlug = val
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '') // remove special characters
      .trim()
      .replace(/\s+/g, '-'); // replace spaces with dashes

    setFormData(prev => ({
      ...prev,
      title: val,
      slug: generatedSlug
    }));
  };

  // Add templates for block contents to decrease complexity
  const appendTemplateOutline = (type) => {
    let blocks = [];
    if (type === 'review') {
      blocks = [
        { type: 'heading', text: 'Overview of the Development' },
        { type: 'paragraph', text: 'This newly launched premium apartment suite offers state-of-the-art structural standards...' },
        { type: 'heading', text: 'Key Pros & Design Aesthetics' },
        { type: 'list', items: ['Double-height entrance foyer with Spanish marble.', 'Eco-friendly rainwater harvesting and solar reserves.', 'Advanced multi-tier security and card keys.'] },
        { type: 'quote', text: '“Architectural elegance and durable engineering define this premier layout.”' }
      ];
    } else if (type === 'report') {
      blocks = [
        { type: 'heading', text: 'Market Trends & Price Movements' },
        { type: 'paragraph', text: 'Our statistical indices indicate property valuations in this premium corridor grew by 14.5% year-on-year...' },
        { type: 'heading', text: 'Strategic Projections for Buyers' },
        { type: 'list', items: ['High rental demand from diplomatic and multinational executives.', 'Excellent road connectivity near key regional highways.', 'Long-term appreciation secured by land scarcity.'] }
      ];
    }
    
    setFormData(prev => ({
      ...prev,
      content: [...prev.content, ...blocks]
    }));
  };

  // File upload for Featured Image thumbnail
  const handleThumbnailUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await uploadImage(file);
      setFormData(prev => ({
        ...prev,
        thumbnail: url
      }));
    } catch (err) {
      alert(err.message || 'Thumbnail upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  // Tags handers
  const addTag = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      if (e.preventDefault) e.preventDefault();
      if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, newTag.trim()]
        }));
        setNewTag('');
      }
    }
  };

  const removeTag = (indexToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter((_, idx) => idx !== indexToRemove)
    }));
  };

  // Content Builder block actions
  const addBlock = (type) => {
    let newBlock;
    if (type === 'heading') newBlock = { type: 'heading', text: '' };
    else if (type === 'paragraph') newBlock = { type: 'paragraph', text: '' };
    else if (type === 'image') newBlock = { type: 'image', url: '' };
    else if (type === 'quote') newBlock = { type: 'quote', text: '' };
    else if (type === 'divider') newBlock = { type: 'divider', text: '' };
    else if (type === 'list') newBlock = { type: 'list', items: [''] };
    else if (type === 'code') newBlock = { type: 'code', language: 'javascript', code: '' };
    else if (type === 'video') newBlock = { type: 'video', url: '' };
    else if (type === 'callout') newBlock = { type: 'callout', style: 'info', text: '' };
    else if (type === 'button') newBlock = { type: 'button', text: '', url: '' };
    else if (type === 'table') newBlock = { type: 'table', headers: ['Column 1', 'Column 2'], rows: [['', '']] };

    setFormData(prev => ({
      ...prev,
      content: [...prev.content, newBlock]
    }));
  };

  const updateBlockValue = (index, value) => {
    setFormData(prev => {
      const updated = [...prev.content];
      if (updated[index].type === 'list') {
        return prev;
      }
      updated[index] = { ...updated[index], text: value, url: updated[index].type === 'image' ? value : undefined };
      return { ...prev, content: updated };
    });
  };

  const handleImageBlockUpload = async (index, e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await uploadImage(file);
      setFormData(prev => {
        const updated = [...prev.content];
        updated[index] = { ...updated[index], url };
        return { ...prev, content: updated };
      });
    } catch (err) {
      alert(err.message || 'Image upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  // List items helper
  const updateListItem = (blockIndex, itemIndex, value) => {
    setFormData(prev => {
      const updated = [...prev.content];
      const items = [...updated[blockIndex].items];
      items[itemIndex] = value;
      updated[blockIndex] = { ...updated[blockIndex], items };
      return { ...prev, content: updated };
    });
  };

  const addListItem = (blockIndex) => {
    setFormData(prev => {
      const updated = [...prev.content];
      const items = [...updated[blockIndex].items, ''];
      updated[blockIndex] = { ...updated[blockIndex], items };
      return { ...prev, content: updated };
    });
  };

  const removeListItem = (blockIndex, itemIndex) => {
    setFormData(prev => {
      const updated = [...prev.content];
      const items = updated[blockIndex].items.filter((_, idx) => idx !== itemIndex);
      updated[blockIndex] = { ...updated[blockIndex], items: items.length === 0 ? [''] : items };
      return { ...prev, content: updated };
    });
  };

  // Block position adjustment
  const moveBlock = (index, direction) => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === formData.content.length - 1) return;

    const swapWith = direction === 'up' ? index - 1 : index + 1;
    setFormData(prev => {
      const updated = [...prev.content];
      const temp = updated[index];
      updated[index] = updated[swapWith];
      updated[swapWith] = temp;
      return { ...prev, content: updated };
    });
  };

  const deleteBlock = (index) => {
    setFormData(prev => ({
      ...prev,
      content: prev.content.filter((_, idx) => idx !== index)
    }));
  };

  const handleSubmit = (e, targetStatus) => {
    if (e) e.preventDefault();
    
    // Core Verification
    if (!formData.title.trim()) {
      alert('Please enter an Article Title.');
      setActiveTab('details');
      return;
    }
    const authorName = typeof formData.author === 'object' ? formData.author.name : formData.author;
    if (!authorName?.trim()) {
      alert('Please enter an Author Name.');
      setActiveTab('details');
      return;
    }

    const finalStatus = targetStatus || formData.status;
    const finalPublishDate = finalStatus === 'Published' && !formData.publishDate 
      ? new Date().toISOString().split('T')[0] 
      : formData.publishDate;

    onSave({
      ...formData,
      status: finalStatus,
      publishDate: finalPublishDate
    });
  };

  return (
    <div id="blog-form-container" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:p-8 shadow-xl animate-fade-in font-sans">
      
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
              <span>Back to Blogs</span>
            </button>
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2 leading-none">
              <BookOpen className="w-4.5 h-4.5 text-indigo-400" />
              {blogToEdit ? `Edit Article: ${formData.title}` : 'Write New Article'}
            </h2>
            <p className="text-[11px] text-slate-500 mt-1">Draft, schedule and build gorgeous real-estate articles with ease.</p>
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
            {/* Dynamic Navigation Tabs */}
      <div className="flex border-b border-slate-800 pb-3 gap-2 overflow-x-auto text-xs font-bold mb-6 scrollbar-none">
        {[
          { id: 'details', label: '1. Basic Info & Image', icon: Layers, desc: 'Set up core parameters and cover image' },
          { id: 'builder', label: '2. Dynamic Content Builder', icon: FileText, desc: 'Write your story in beautiful, easily re-ordered elements' }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 py-1.5 px-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                isActive 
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

      {/* Tab Contents */}
      <div className="space-y-6">
        
        {/* TAB 1: BASIC INFO & COVER IMAGE */}
        {activeTab === 'details' && (
          <div id="tab-article-details" className="space-y-6">
            
            {/* Core Content Information */}
            <div className="bg-slate-950/40 border border-slate-850 rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-800/60">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Core Article Parameters</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Title */}
                <div className="space-y-2 md:col-span-2">
                  <label htmlFor="blog-title-input" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Article Title <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="blog-title-input"
                    value={formData.title}
                    onChange={handleTitleChange}
                    required
                    placeholder="e.g. Navigating Real Estate Investment Trends in Dhaka"
                    className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-650"
                  />
                </div>

                {/* Author */}
                <div className="space-y-2 md:col-span-2">
                  <label htmlFor="blog-author-input" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Author Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="blog-author-input"
                    value={typeof formData.author === 'object' ? formData.author.name || '' : formData.author}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      author: typeof prev.author === 'object' ? { ...prev.author, name: e.target.value } : e.target.value
                    }))}
                    required
                    placeholder="e.g. Engr. Kamal Uddin"
                    className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-650"
                  />
                  {typeof formData.author === 'object' && (
                    <div className="grid grid-cols-2 gap-3 mt-3">
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Author Avatar URL</label>
                        <input
                          type="url"
                          value={formData.author.avatar || ''}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            author: { ...prev.author, avatar: e.target.value }
                          }))}
                          placeholder="https://..."
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Designation</label>
                        <input
                          type="text"
                          value={formData.author.designation || ''}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            author: { ...prev.author, designation: e.target.value }
                          }))}
                          placeholder="e.g. Senior Architect"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                        />
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* Excerpt */}
            <div className="space-y-2 md:col-span-2">
              <label htmlFor="blog-excerpt-input" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Excerpt
              </label>
              <textarea
                id="blog-excerpt-input"
                value={formData.excerpt}
                onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                rows={2}
                placeholder="A short 2-3 sentence summary of the article for cards and SEO..."
                className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-650"
              />
            </div>

            {/* Category & Read Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label htmlFor="blog-category-input" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Category
                </label>
                <input
                  type="text"
                  id="blog-category-input"
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  placeholder="e.g. Real Estate, Market Analysis"
                  className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-650"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="blog-readtime-input" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Read Time
                </label>
                <input
                  type="text"
                  id="blog-readtime-input"
                  value={formData.readTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, readTime: e.target.value }))}
                  placeholder="e.g. 6 min read"
                  className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-650"
                />
              </div>
            </div>

            {/* Publish Settings */}
            <div className="bg-slate-950/40 border border-slate-850 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-800/60">
                <Settings className="w-4 h-4 text-indigo-400" />
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Publish Status</h3>
              </div>

              {/* Status buttons */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Status Selection
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, status: 'Draft' }))}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      formData.status === 'Draft'
                        ? 'bg-slate-800 border-slate-650 text-slate-200 ring-1 ring-slate-700 shadow'
                        : 'bg-slate-950 border-slate-850 text-slate-500 hover:text-slate-400'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${formData.status === 'Draft' ? 'bg-indigo-400' : 'bg-slate-600'}`}></div>
                    <span>Draft Mode</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, status: 'Published' }))}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      formData.status === 'Published'
                        ? 'bg-indigo-950/60 border-indigo-800 text-indigo-400 ring-1 ring-indigo-900 shadow'
                        : 'bg-slate-950 border-slate-850 text-slate-500 hover:text-slate-400'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${formData.status === 'Published' ? 'bg-indigo-400' : 'bg-slate-600'}`}></div>
                    <span>Published</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Featured Cover Image */}
            <div className="bg-slate-950/40 border border-slate-850 rounded-2xl p-6 space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800/60">
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Featured Cover Image</h3>
                </div>
                <div className="flex bg-slate-900 p-0.5 rounded-lg border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setImageType('url')}
                    className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                      imageType === 'url' ? 'bg-slate-800 text-white border border-slate-750' : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    Image URL
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageType('upload')}
                    className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                      imageType === 'upload' ? 'bg-slate-800 text-white border border-slate-750' : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    File Upload
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 space-y-2">
                  {imageType === 'url' ? (
                    <>
                      <input
                        type="url"
                        value={typeof formData.thumbnail === 'object' ? formData.thumbnail.url || '' : formData.thumbnail}
                        onChange={(e) => setFormData(prev => ({
                          ...prev,
                          thumbnail: typeof prev.thumbnail === 'object' ? { ...prev.thumbnail, url: e.target.value } : e.target.value
                        }))}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-300 focus:outline-none transition-all font-mono placeholder:text-slate-700"
                      />
                      {typeof formData.thumbnail === 'object' && (
                        <input
                          type="text"
                          value={formData.thumbnail.alt || ''}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            thumbnail: { ...prev.thumbnail, alt: e.target.value }
                          }))}
                          placeholder="Alt text for image (e.g. Luxury apartment in Gulshan)"
                          className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2 text-xs text-slate-300 focus:outline-none transition-all placeholder:text-slate-700"
                        />
                      )}
                    </>
                  ) : (
                    <div className={`relative border border-dashed rounded-xl p-5 transition-all bg-slate-950 flex flex-col items-center justify-center text-center ${isUploading ? 'border-indigo-500/50 opacity-60' : 'border-slate-850 hover:border-slate-700 hover:bg-slate-900/20 cursor-pointer'}`}>
                      {isUploading ? (
                        <>
                          <div className="w-6 h-6 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin mb-2"></div>
                          <span className="text-xs text-indigo-400 font-bold">Uploading...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-6 h-6 text-indigo-500/80 mb-2" />
                          <span className="text-xs text-slate-300 font-bold">Select Local Media File</span>
                          <span className="text-[10px] text-slate-500 mt-0.5">Supports PNG, JPG, WEBP formats</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleThumbnailUpload}
                        disabled={isUploading}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                  )}
                  <p className="text-[10px] text-slate-500">
                    We recommend high-definition wide landscape graphics (aspect 16:9) to maintain stunning article resolutions.
                  </p>
                </div>

                {/* Cover Image Preview */}
                <div className="w-full h-32 border border-slate-850 rounded-xl bg-slate-950 overflow-hidden flex items-center justify-center relative group shadow-inner">
                  {formData.thumbnail ? (
                    <>
                      <img 
                        src={typeof formData.thumbnail === 'object' ? formData.thumbnail.url : formData.thumbnail} 
                        alt={typeof formData.thumbnail === 'object' ? (formData.thumbnail.alt || 'Cover Thumbnail') : 'Cover Thumbnail'} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, thumbnail: '' }))}
                        className="absolute top-2 right-2 p-1.5 bg-slate-950/80 rounded-lg text-slate-400 hover:text-red-400 border border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : (
                    <div className="text-center p-3 text-slate-700">
                      <ImageIcon className="w-7 h-7 mx-auto mb-1.5 opacity-40" />
                      <span className="text-[10px] font-bold uppercase tracking-wider block">No Cover Selected</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* SEO Settings */}
            <div className="bg-slate-950/40 border border-slate-850 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-800/60">
                <Globe className="w-4 h-4 text-indigo-400" />
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">SEO Settings</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Meta Title</label>
                  <input
                    type="text"
                    value={formData.seo.metaTitle}
                    onChange={(e) => setFormData(prev => ({ ...prev, seo: { ...prev.seo, metaTitle: e.target.value } }))}
                    placeholder="SEO title (defaults to article title)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Meta Description</label>
                  <textarea
                    value={formData.seo.metaDescription}
                    onChange={(e) => setFormData(prev => ({ ...prev, seo: { ...prev.seo, metaDescription: e.target.value } }))}
                    rows={2}
                    placeholder="Brief description for search engines"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Keywords</label>
                  <input
                    type="text"
                    value={formData.seo.keywords}
                    onChange={(e) => setFormData(prev => ({ ...prev, seo: { ...prev.seo, keywords: e.target.value } }))}
                    placeholder="real estate, dhaka, luxury"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Robots</label>
                  <select
                    value={formData.seo.robots}
                    onChange={(e) => setFormData(prev => ({ ...prev, seo: { ...prev.seo, robots: e.target.value } }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all cursor-pointer"
                  >
                    <option value="index,follow" className="bg-slate-950">index, follow</option>
                    <option value="noindex,follow" className="bg-slate-950">noindex, follow</option>
                    <option value="index,nofollow" className="bg-slate-950">index, nofollow</option>
                    <option value="noindex,nofollow" className="bg-slate-950">noindex, nofollow</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Canonical URL</label>
                  <input
                    type="url"
                    value={formData.seo.canonical}
                    onChange={(e) => setFormData(prev => ({ ...prev, seo: { ...prev.seo, canonical: e.target.value } }))}
                    placeholder="https://..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">OG Image</label>
                  <input
                    type="url"
                    value={formData.seo.ogImage}
                    onChange={(e) => setFormData(prev => ({ ...prev, seo: { ...prev.seo, ogImage: e.target.value } }))}
                    placeholder="https://..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DYNAMIC CONTENT BUILDER */}
        {activeTab === 'builder' && (
          <div id="tab-content-builder" className="space-y-6 animate-fade-in">
            
            {/* Context Tip & Template Trays */}
            <div className="bg-slate-950/40 p-5 border border-slate-850 rounded-2xl flex flex-wrap md:flex-nowrap gap-4 items-center justify-between">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-950/50 rounded-xl text-indigo-400 border border-indigo-900/60 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Advanced Article Layout Builder</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Construct high-end articles utilizing blocks instead of complex, messy markdown textareas. Reorder, add images or quotes with single taps.
                  </p>
                </div>
              </div>
              
              {/* Templates Insert Trays */}
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => appendTemplateOutline('review')}
                  className="py-1.5 px-3 bg-slate-950 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-850 rounded-xl text-[10px] font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Plus className="w-3 h-3 text-indigo-400" />
                  <span>Insert Review Layout</span>
                </button>
                <button
                  type="button"
                  onClick={() => appendTemplateOutline('report')}
                  className="py-1.5 px-3 bg-slate-950 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-850 rounded-xl text-[10px] font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Plus className="w-3 h-3 text-indigo-400" />
                  <span>Insert Analysis Layout</span>
                </button>
              </div>
            </div>

            {/* Core Blocks Action Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2 p-3.5 bg-slate-950 border border-slate-850 rounded-2xl shadow-inner">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest px-2 flex items-center gap-1">
                <Grid className="w-3.5 h-3.5 text-slate-500" />
                <span>+ Add Article Element:</span>
              </span>
              
              <button
                type="button"
                onClick={() => addBlock('heading')}
                className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Heading className="w-3.5 h-3.5 text-indigo-400" />
                <span>Heading</span>
              </button>

              <button
                type="button"
                onClick={() => addBlock('paragraph')}
                className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <AlignLeft className="w-3.5 h-3.5 text-indigo-400" />
                <span>Paragraph</span>
              </button>

              <button
                type="button"
                onClick={() => addBlock('image')}
                className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <ImageIcon className="w-3.5 h-3.5 text-indigo-400" />
                <span>Image Section</span>
              </button>

              <button
                type="button"
                onClick={() => addBlock('list')}
                className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <List className="w-3.5 h-3.5 text-indigo-400" />
                <span>Bullet List</span>
              </button>

              <button
                type="button"
                onClick={() => addBlock('quote')}
                className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Quote className="w-3.5 h-3.5 text-indigo-400" />
                <span>Quotation</span>
              </button>

              <button
                type="button"
                onClick={() => addBlock('divider')}
                className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Minus className="w-3.5 h-3.5 text-indigo-400" />
                <span>Divider Line</span>
              </button>

              <button
                type="button"
                onClick={() => addBlock('code')}
                className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <span className="text-indigo-400 font-mono font-bold text-sm">{'{ }'}</span>
                <span>Code</span>
              </button>

              <button
                type="button"
                onClick={() => addBlock('video')}
                className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <span className="text-indigo-400 font-bold text-sm">▶</span>
                <span>Video</span>
              </button>

              <button
                type="button"
                onClick={() => addBlock('callout')}
                className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <span className="text-indigo-400 font-bold text-sm">!</span>
                <span>Callout</span>
              </button>

              <button
                type="button"
                onClick={() => addBlock('button')}
                className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <span className="text-indigo-400 font-bold text-sm">▢</span>
                <span>Button</span>
              </button>

              <button
                type="button"
                onClick={() => addBlock('table')}
                className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Grid className="w-3.5 h-3.5 text-indigo-400" />
                <span>Table</span>
              </button>
            </div>

            {/* Rendered Interactive Blocks */}
            <div className="space-y-4">
              {formData.content.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-slate-850 rounded-2xl bg-slate-950/20">
                  <FileText className="w-10 h-10 text-slate-700 mx-auto mb-3 opacity-40 animate-pulse" />
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Your Article is Empty</p>
                  <p className="text-[11px] text-slate-500 mt-1">Select elements above to populate draft content.</p>
                </div>
              ) : (
                formData.content.map((block, index) => (
                  <div 
                    key={index}
                    className="group relative bg-slate-950/40 border border-slate-850 hover:border-slate-700 rounded-2xl p-5 hover:bg-slate-950/60 transition-all flex gap-4 shadow-md"
                  >
                    {/* Left Block Position Sorters */}
                    <div className="flex flex-col justify-between items-center border-r border-slate-850 pr-4 shrink-0">
                      <div className="flex flex-col gap-1">
                        <button
                          type="button"
                          onClick={() => moveBlock(index, 'up')}
                          disabled={index === 0}
                          className="p-1.5 rounded-lg border border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-white transition-all disabled:opacity-20 disabled:pointer-events-none cursor-pointer"
                          title="Move Up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveBlock(index, 'down')}
                          disabled={index === formData.content.length - 1}
                          className="p-1.5 rounded-lg border border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-white transition-all disabled:opacity-20 disabled:pointer-events-none cursor-pointer"
                          title="Move Down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Order Badge */}
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-850">
                        #{index + 1}
                      </span>
                    </div>

                    {/* Middle Inputs */}
                    <div className="flex-1 space-y-3">
                      
                      {/* Heading Block */}
                      {block.type === 'heading' && (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Heading className="w-3.5 h-3.5 text-indigo-400" />
                            <span>Heading Text Block</span>
                          </label>
                          <input
                            type="text"
                            value={block.text}
                            onChange={(e) => updateBlockValue(index, e.target.value)}
                            placeholder="e.g. Structural Excellence and Interior Layout Advancements"
                            className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none transition-all font-bold"
                          />
                        </div>
                      )}

                      {/* Paragraph Block */}
                      {block.type === 'paragraph' && (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                            <AlignLeft className="w-3.5 h-3.5 text-indigo-400" />
                            <span>Paragraph content</span>
                          </label>
                          <textarea
                            value={block.text}
                            onChange={(e) => updateBlockValue(index, e.target.value)}
                            rows={3}
                            placeholder="Type informational, high-end descriptive content here. Highlight details on materials, ROI projections, or locations."
                            className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none transition-all placeholder:text-slate-700 leading-relaxed"
                          />
                        </div>
                      )}

                      {/* Quote Block */}
                      {block.type === 'quote' && (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Quote className="w-3.5 h-3.5 text-indigo-400" />
                            <span>Quoted Highlight Statement</span>
                          </label>
                          <textarea
                            value={block.text}
                            onChange={(e) => updateBlockValue(index, e.target.value)}
                            rows={2}
                            placeholder="“We design structures not merely to populate skylines, but to construct generational legacies.”"
                            className="w-full bg-slate-950 border border-indigo-950/40 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/80 transition-all italic pl-5 border-l-2 border-l-indigo-500 placeholder:text-slate-700 leading-relaxed"
                          />
                        </div>
                      )}

                      {/* Divider Block */}
                      {block.type === 'divider' && (
                        <div className="py-4 flex items-center justify-center gap-3">
                          <span className="h-[1px] bg-slate-850 flex-1"></span>
                          <span className="text-[9px] font-extrabold text-slate-600 uppercase tracking-widest bg-slate-950 px-3.5 py-1 rounded border border-slate-850">
                            Article Body Break Line
                          </span>
                          <span className="h-[1px] bg-slate-850 flex-1"></span>
                        </div>
                      )}

                      {/* Image Block */}
                      {block.type === 'image' && (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                            <ImageIcon className="w-3.5 h-3.5 text-indigo-400" />
                            <span>Section Media Link or Local File</span>
                          </label>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                            <div className="md:col-span-2 space-y-2">
                              <input
                                type="text"
                                value={block.url || ''}
                                onChange={(e) => updateBlockValue(index, e.target.value)}
                                placeholder="https://images.unsplash.com/photo-..."
                                className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3.5 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all font-mono"
                              />
                              <div className={`relative border border-dashed rounded-lg py-2 px-3 text-center transition-colors bg-slate-950 flex items-center justify-center gap-2 ${isUploading ? 'border-indigo-500/50 opacity-60' : 'border-slate-850 hover:border-slate-700 cursor-pointer'}`}>
                                {isUploading ? (
                                  <>
                                    <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
                                    <span className="text-[11px] text-indigo-400">Uploading...</span>
                                  </>
                                ) : (
                                  <>
                                    <Upload className="w-3.5 h-3.5 text-slate-500" />
                                    <span className="text-[11px] text-slate-400">Upload replacement file</span>
                                  </>
                                )}
                                <input 
                                  type="file" 
                                  accept="image/*"
                                  onChange={(e) => handleImageBlockUpload(index, e)}
                                  disabled={isUploading}
                                  className="absolute inset-0 opacity-0 cursor-pointer"
                                />
                              </div>
                            </div>
                            <div className="h-20 border border-slate-850 rounded-lg bg-slate-950 overflow-hidden flex items-center justify-center relative">
                              {block.url ? (
                                <img 
                                  src={block.url} 
                                  alt="Section Element" 
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover" 
                                />
                              ) : (
                                <span className="text-[9px] font-bold text-slate-700 uppercase tracking-widest">No Media Preview</span>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Bullet List Block */}
                      {block.type === 'list' && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between pb-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                              <List className="w-3.5 h-3.5 text-indigo-400" />
                              <span>List Parameters</span>
                            </label>
                            <button
                              type="button"
                              onClick={() => addListItem(index)}
                              className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Add Point</span>
                            </button>
                          </div>

                          <div className="space-y-2">
                            {block.items.map((item, itemIdx) => (
                              <div key={itemIdx} className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0"></span>
                                <input
                                  type="text"
                                  value={item}
                                  onChange={(e) => updateListItem(index, itemIdx, e.target.value)}
                                  placeholder={`Point Item #${itemIdx + 1}...`}
                                  className="flex-1 bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-all"
                                />
                                <button
                                  type="button"
                                  onClick={() => removeListItem(index, itemIdx)}
                                  className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-900 rounded-lg transition-all cursor-pointer animate-fade-in"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Code Block */}
                      {block.type === 'code' && (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                            <span className="text-indigo-400 font-mono font-bold text-xs">{'{ }'}</span>
                            <span>Code Block</span>
                          </label>
                          <div className="grid grid-cols-4 gap-3">
                            <select
                              value={block.language || 'javascript'}
                              onChange={(e) => {
                                setFormData(prev => {
                                  const updated = [...prev.content];
                                  updated[index] = { ...updated[index], language: e.target.value };
                                  return { ...prev, content: updated };
                                });
                              }}
                              className="col-span-1 bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all cursor-pointer"
                            >
                              <option value="javascript" className="bg-slate-950">JavaScript</option>
                              <option value="python" className="bg-slate-950">Python</option>
                              <option value="html" className="bg-slate-950">HTML</option>
                              <option value="css" className="bg-slate-950">CSS</option>
                              <option value="bash" className="bg-slate-950">Bash</option>
                              <option value="json" className="bg-slate-950">JSON</option>
                              <option value="typescript" className="bg-slate-950">TypeScript</option>
                            </select>
                          </div>
                          <textarea
                            value={block.code || ''}
                            onChange={(e) => {
                              setFormData(prev => {
                                const updated = [...prev.content];
                                updated[index] = { ...updated[index], code: e.target.value };
                                return { ...prev, content: updated };
                              });
                            }}
                            rows={5}
                            placeholder="Paste your code here..."
                            className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 rounded-xl px-4 py-3 text-xs font-mono text-slate-200 focus:outline-none transition-all"
                          />
                        </div>
                      )}

                      {/* Video Block */}
                      {block.type === 'video' && (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                            <span className="text-indigo-400 font-bold text-xs">▶</span>
                            <span>Video Embed URL</span>
                          </label>
                          <input
                            type="url"
                            value={block.url || ''}
                            onChange={(e) => {
                              setFormData(prev => {
                                const updated = [...prev.content];
                                updated[index] = { ...updated[index], url: e.target.value };
                                return { ...prev, content: updated };
                              });
                            }}
                            placeholder="https://www.youtube.com/watch?v=..."
                            className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                          />
                        </div>
                      )}

                      {/* Callout Block */}
                      {block.type === 'callout' && (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                            <span className="text-indigo-400 font-bold text-xs">!</span>
                            <span>Callout Text</span>
                          </label>
                          <div className="flex gap-2 mb-2">
                            {['info', 'warning', 'success', 'danger'].map((style) => (
                              <button
                                key={style}
                                type="button"
                                onClick={() => {
                                  setFormData(prev => {
                                    const updated = [...prev.content];
                                    updated[index] = { ...updated[index], style };
                                    return { ...prev, content: updated };
                                  });
                                }}
                                className={`py-1 px-2.5 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                                  (block.style || 'info') === style
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                                }`}
                              >
                                {style}
                              </button>
                            ))}
                          </div>
                          <textarea
                            value={block.text || ''}
                            onChange={(e) => {
                              setFormData(prev => {
                                const updated = [...prev.content];
                                updated[index] = { ...updated[index], text: e.target.value };
                                return { ...prev, content: updated };
                              });
                            }}
                            rows={2}
                            placeholder="Callout message..."
                            className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none transition-all"
                          />
                        </div>
                      )}

                      {/* Button Block */}
                      {block.type === 'button' && (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                            <span className="text-indigo-400 font-bold text-xs">▢</span>
                            <span>Button Link</span>
                          </label>
                          <div className="grid grid-cols-2 gap-3">
                            <input
                              type="text"
                              value={block.text || ''}
                              onChange={(e) => {
                                setFormData(prev => {
                                  const updated = [...prev.content];
                                  updated[index] = { ...updated[index], text: e.target.value };
                                  return { ...prev, content: updated };
                                });
                              }}
                              placeholder="Button Text"
                              className="bg-slate-950 border border-slate-850 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                            />
                            <input
                              type="url"
                              value={block.url || ''}
                              onChange={(e) => {
                                setFormData(prev => {
                                  const updated = [...prev.content];
                                  updated[index] = { ...updated[index], url: e.target.value };
                                  return { ...prev, content: updated };
                                });
                              }}
                              placeholder="/contact"
                              className="bg-slate-950 border border-slate-850 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                            />
                          </div>
                        </div>
                      )}

                      {/* Table Block */}
                      {block.type === 'table' && (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Grid className="w-3.5 h-3.5 text-indigo-400" />
                            <span>Table Editor</span>
                          </label>
                          <div className="space-y-2 overflow-x-auto">
                            <div className="flex gap-2">
                              {(block.headers || []).map((header, hIdx) => (
                                <input
                                  key={hIdx}
                                  type="text"
                                  value={header}
                                  onChange={(e) => {
                                    setFormData(prev => {
                                      const updated = [...prev.content];
                                      const headers = [...(updated[index].headers || [])];
                                      headers[hIdx] = e.target.value;
                                      updated[index] = { ...updated[index], headers };
                                      return { ...prev, content: updated };
                                    });
                                  }}
                                  placeholder={`Header ${hIdx + 1}`}
                                  className="flex-1 min-w-[120px] bg-slate-950 border border-slate-850 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                                />
                              ))}
                            </div>
                            {(block.rows || []).map((row, rIdx) => (
                              <div key={rIdx} className="flex gap-2">
                                {row.map((cell, cIdx) => (
                                  <input
                                    key={cIdx}
                                    type="text"
                                    value={cell}
                                    onChange={(e) => {
                                      setFormData(prev => {
                                        const updated = [...prev.content];
                                        const rows = updated[index].rows.map(r => [...r]);
                                        rows[rIdx][cIdx] = e.target.value;
                                        updated[index] = { ...updated[index], rows };
                                        return { ...prev, content: updated };
                                      });
                                    }}
                                    placeholder={`Row ${rIdx + 1}, Col ${cIdx + 1}`}
                                    className="flex-1 min-w-[120px] bg-slate-950 border border-slate-850 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                                  />
                                ))}
                                <button
                                  type="button"
                                  onClick={() => {
                                    setFormData(prev => {
                                      const updated = [...prev.content];
                                      updated[index] = { ...updated[index], rows: updated[index].rows.filter((_, i) => i !== rIdx) };
                                      return { ...prev, content: updated };
                                    });
                                  }}
                                  className="p-1.5 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            ))}
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setFormData(prev => {
                                    const updated = [...prev.content];
                                    const cols = (updated[index].headers || []).length || 2;
                                    updated[index] = { ...updated[index], rows: [...(updated[index].rows || []), Array(cols).fill('')] };
                                    return { ...prev, content: updated };
                                  });
                                }}
                                className="py-1 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[10px] font-bold rounded-lg transition-all cursor-pointer"
                              >
                                + Add Row
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Right side delete element */}
                    <div className="flex flex-col justify-start">
                      <button
                        type="button"
                        onClick={() => deleteBlock(index)}
                        className="p-2 text-slate-500 hover:text-red-400 hover:bg-slate-950 rounded-xl border border-slate-850 hover:border-red-950/40 transition-all cursor-pointer shadow"
                        title="Remove block item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                ))
              )}
            </div>

          </div>
        )}

      </div>

      {/* Footer Actions */}
      <div className="mt-8 pt-5 border-t border-slate-800 flex flex-wrap gap-3 items-center justify-between">
        <button
          type="button"
          onClick={onCancel}
          className="py-2.5 px-4 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 text-xs font-bold rounded-xl transition-all cursor-pointer"
        >
          Cancel
        </button>
        
        <div className="flex gap-2.5 shrink-0">
          {formData.status === 'Draft' ? (
            <>
              <button
                type="button"
                onClick={(e) => handleSubmit(e, 'Draft')}
                className="py-2.5 px-4.5 bg-slate-850 hover:bg-slate-800 border border-slate-800 text-slate-100 text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={(e) => handleSubmit(e, 'Published')}
                className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-500 text-slate-950 text-xs font-bold rounded-xl transition-all cursor-pointer shadow-lg shadow-indigo-950/30 flex items-center gap-1.5"
              >
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Publish Article</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={(e) => handleSubmit(e, 'Draft')}
                className="py-2.5 px-4.5 bg-slate-850 hover:bg-slate-800 border border-slate-800 text-slate-250 text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Revert to Draft
              </button>
              <button
                type="button"
                onClick={(e) => handleSubmit(e, 'Published')}
                className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-500 text-slate-950 text-xs font-bold rounded-xl transition-all cursor-pointer shadow-lg shadow-indigo-950/30 flex items-center gap-1.5"
              >
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Update & Save Article</span>
              </button>
            </>
          )}
        </div>
      </div>

    </div>
  );
}
