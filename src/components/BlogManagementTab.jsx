/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit3, 
  Trash2, 
  Eye, 
  Calendar, 
  BookOpen, 
  TrendingUp, 
  Eye as ViewIcon, 
  ChevronDown,
  ArrowUpDown,
  MoreVertical,
  SlidersHorizontal,
  Bookmark,
  FileText
} from 'lucide-react';

export default function BlogManagementTab({ 
  blogs, 
  blogsLoading,
  onAddNewBlog, 
  onEditBlog, 
  onDeleteBlog, 
  onPreviewBlog 
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const safeBlogs = Array.isArray(blogs) ? blogs : [];

  const safeString = (val, fallback = '') => val != null && typeof val === 'string' ? val : fallback;
  const safeArray = (val) => Array.isArray(val) ? val : [];

  const filteredBlogs = safeBlogs.filter(blog => {
    if (!blog || typeof blog !== 'object') return false;
    const authorName = blog.author && typeof blog.author === 'object'
      ? safeString(blog.author.name)
      : safeString(blog.author);
    const title = safeString(blog.title).toLowerCase();
    const searchLower = search.toLowerCase();
    const matchesSearch =
      title.includes(searchLower) ||
      authorName.toLowerCase().includes(searchLower) ||
      (blog.excerpt && safeString(blog.excerpt).toLowerCase().includes(searchLower)) ||
      (Array.isArray(blog.tags) && blog.tags.some(tag => safeString(tag).toLowerCase().includes(searchLower)));
    const matchesStatus = statusFilter === 'All' || blog.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    if (sortBy === 'newest') {
      return (safeString(b.publishDate) || '0000-00-00').localeCompare(safeString(a.publishDate) || '0000-00-00');
    }
    if (sortBy === 'oldest') {
      return (safeString(a.publishDate) || '9999-99-99').localeCompare(safeString(b.publishDate) || '9999-99-99');
    }
    if (sortBy === 'views') {
      return (b.views || 0) - (a.views || 0);
    }
    return 0;
  });

  return (
    <div id="blog-management-tab-root" className="space-y-6 animate-fade-in font-sans">
      
      {/* Page Title & Subtitle + Top Action Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <BookOpen className="w-7 h-7 text-indigo-400" />
            <span>Blog Management</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage blog posts, create new articles, edit existing ones, publish or save drafts.
          </p>
        </div>

        <button
          type="button"
          id="btn-new-blog"
          onClick={onAddNewBlog}
          className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-lg shadow-indigo-900/20 hover:shadow-indigo-900/35 flex items-center justify-center gap-2 shrink-0 md:self-end"
        >
          <Plus className="w-4 h-4" />
          <span>New Blog</span>
        </button>
      </div>

      {/* Top Filter and Actions Row */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4 shadow-xl">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          
          {/* Search Input */}
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by title, author, tag, excerpt..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600"
            />
          </div>

          {/* Filters Selectors Row */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            
            {/* Status Filter */}
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 flex-1 sm:flex-none">
              <span className="text-xs font-bold text-slate-500">STATUS:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer"
              >
                <option value="All" className="bg-slate-950">All</option>
                <option value="Published" className="bg-slate-950">Published</option>
                <option value="Draft" className="bg-slate-950">Draft</option>
              </select>
            </div>

            {/* Sort Filter */}
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 flex-1 sm:flex-none">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer"
              >
                <option value="newest" className="bg-slate-950">Newest First</option>
                <option value="oldest" className="bg-slate-950">Oldest First</option>
                <option value="views" className="bg-slate-950">Most Viewed</option>
              </select>
            </div>

          </div>

        </div>
      </div>

      {/* Blog Posts Display Table / Mobile Cards */}
      {blogsLoading ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center shadow-xl">
          <div className="w-8 h-8 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-xs text-slate-400 font-medium">Loading blog posts...</p>
        </div>
      ) : (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        
        {/* Desktop View Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/40 border-b border-slate-800/80 text-xs font-bold uppercase tracking-widest text-slate-400">
                <th className="py-4 px-5">Thumbnail</th>
                <th className="py-4 px-5">Title</th>
                <th className="py-4 px-5">Author</th>
                <th className="py-4 px-5">Status</th>
                <th className="py-4 px-5">Views</th>
                <th className="py-4 px-5">Published Date</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-slate-500 text-xs">
                    <FileText className="w-8 h-8 text-slate-600 mx-auto mb-2 opacity-50" />
                    <span>No blog posts found matching your active filters.</span>
                  </td>
                </tr>
              ) : (
                filteredBlogs.map((blog, blogIdx) => {
                  const blogTitle = blog?.title || 'Untitled Blog';
                  const blogExcerpt = blog?.excerpt || '';
                  const blogTags = Array.isArray(blog?.tags) ? blog.tags : [];
                  const blogViews = blog?.views != null ? blog.views : 0;
                  const blogPublishDate = blog?.publishDate || '';
                  const blogStatus = blog?.status || 'Draft';
                  const blogId = blog?._id || blog?.id || `blog-${blogIdx}`;
                  const blogAuthorName = blog?.author && typeof blog.author === 'object'
                    ? (blog.author.name || 'Unknown')
                    : (blog?.author || 'Unknown');
                  const blogAvatar = blog?.author && typeof blog.author === 'object' ? (blog.author.avatar || '') : '';
                  const blogThumbnail = blog?.thumbnail && typeof blog.thumbnail === 'object'
                    ? (blog.thumbnail.url || '')
                    : (blog?.thumbnail || '');
                  const blogThumbnailAlt = blog?.thumbnail && typeof blog.thumbnail === 'object' ? (blog.thumbnail.alt || blogTitle) : blogTitle;
                  const blogAuthorInitial = (blogAuthorName || '?').charAt(0).toUpperCase();
                  return (
                  <tr 
                    key={blogId}
                    className="hover:bg-slate-950/25 transition-colors text-xs text-slate-300"
                  >
                    
                    {/* Thumbnail Column */}
                    <td className="py-3 px-5">
                      <div className="w-14 h-9 rounded-lg border border-slate-800 bg-slate-950 overflow-hidden shrink-0 flex items-center justify-center">
                        {blogThumbnail ? (
                          <img 
                            src={blogThumbnail}
                            alt={blogThumbnailAlt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <FileText className="w-4 h-4 text-slate-600" />
                        )}
                      </div>
                    </td>

                    {/* Title & tags Column */}
                    <td className="py-3 px-5 max-w-xs lg:max-w-md">
                      <div className="space-y-1">
                        <span className="font-bold text-white hover:text-indigo-400 transition-colors cursor-pointer block text-sm truncate" onClick={() => onPreviewBlog(blog)}>
                          {blogTitle}
                        </span>
                        {blogExcerpt && (
                          <p className="text-xs text-slate-400 line-clamp-1 italic">{blogExcerpt}</p>
                        )}
                        {blogTags.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {blogTags.slice(0, 3).map((tag, idx) => (
                              <span key={idx} className="px-1 text-[11px] font-semibold text-slate-500 uppercase">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Author Column */}
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-full bg-slate-850 flex items-center justify-center text-xs font-bold text-indigo-400 shrink-0 border border-slate-800">
                          {blogAuthorInitial}
                        </div>
                        <span className="font-medium text-slate-200">
                          {blogAuthorName}
                        </span>
                      </div>
                    </td>

                    {/* Status badge Column */}
                    <td className="py-3 px-5">
                      {blogStatus === 'Published' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-indigo-950/40 border border-indigo-900/40 text-indigo-400 rounded-md text-xs font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                          <span>Published</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-950 border border-slate-850 text-slate-400 rounded-md text-xs font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                          <span>Draft</span>
                        </span>
                      )}
                    </td>

                    {/* Views Column */}
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-1 font-mono text-slate-400">
                        <ViewIcon className="w-3.5 h-3.5 text-slate-600" />
                        <span>{blogViews}</span>
                      </div>
                    </td>

                    {/* Published Date Column */}
                    <td className="py-3 px-5 font-mono text-slate-400">
                      {blogPublishDate ? (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-600" />
                          <span>{blogPublishDate}</span>
                        </div>
                      ) : (
                        <span className="text-slate-600 italic">Not Scheduled</span>
                      )}
                    </td>

                    {/* Actions Column */}
                    <td className="py-3 px-5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onPreviewBlog(blog)}
                          className="p-1.5 hover:bg-slate-900 text-slate-400 hover:text-indigo-400 rounded-lg border border-transparent hover:border-slate-800 transition-all cursor-pointer"
                          title="Preview"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditBlog(blog)}
                          className="p-1.5 hover:bg-slate-900 text-slate-400 hover:text-white rounded-lg border border-transparent hover:border-slate-800 transition-all cursor-pointer"
                          title="Edit"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteBlog(blogId)}
                          className="p-1.5 hover:bg-slate-900 text-slate-400 hover:text-red-400 rounded-lg border border-transparent hover:border-slate-800 transition-all cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>

                  </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile View Responsive Cards */}
        <div className="block md:hidden divide-y divide-slate-800/60">
          {filteredBlogs.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs px-4">
              <FileText className="w-8 h-8 text-slate-600 mx-auto mb-2 opacity-50" />
              <span>No blog posts found matching your filters.</span>
            </div>
          ) : (
            filteredBlogs.map((blog, blogIdx) => {
              const blogTitle = blog?.title || 'Untitled Blog';
              const blogStatus = blog?.status || 'Draft';
              const blogId = blog?._id || blog?.id || `blog-m-${blogIdx}`;
              const blogAuthorName = blog?.author && typeof blog.author === 'object'
                ? (blog.author.name || 'Unknown')
                : (blog?.author || 'Unknown');
              const blogThumbnail = blog?.thumbnail && typeof blog.thumbnail === 'object'
                ? (blog.thumbnail.url || '')
                : (blog?.thumbnail || '');
              const blogViews = blog?.views != null ? blog.views : 0;
              const blogPublishDate = blog?.publishDate || '';
              return (
              <div 
                key={blogId}
                className="p-4 space-y-4 hover:bg-slate-950/10 transition-colors"
              >
                <div className="flex gap-3">
                  <div className="w-16 h-11 rounded-lg border border-slate-800 bg-slate-950 overflow-hidden shrink-0 flex items-center justify-center">
                    {blogThumbnail ? (
                      <img 
                        src={blogThumbnail}
                        alt={blogTitle}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FileText className="w-5 h-5 text-slate-600" />
                    )}
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <span 
                      onClick={() => onPreviewBlog(blog)}
                      className="font-bold text-white hover:text-indigo-400 transition-colors text-sm cursor-pointer block truncate"
                    >
                      {blogTitle}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {blogStatus === 'Published' ? (
                        <span className="inline-flex items-center gap-1 text-indigo-400 text-[11px] font-bold">
                          <span className="w-1 h-1 rounded-full bg-indigo-400"></span>
                          <span>Published</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-indigo-400 text-[11px] font-bold">
                          <span className="w-1 h-1 rounded-full bg-indigo-400"></span>
                          <span>Draft</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 bg-slate-950/40 p-2.5 border border-slate-850/60 rounded-xl">
                  <div>
                    <span className="text-[11px] font-bold text-slate-500 block uppercase">AUTHOR</span>
                    <span className="text-slate-200 font-medium">{blogAuthorName}</span>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-slate-500 block uppercase">VIEWS</span>
                    <span className="text-slate-200 font-mono font-medium flex items-center gap-1">
                      <ViewIcon className="w-3.5 h-3.5 text-slate-600" />
                      <span>{blogViews}</span>
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[11px] font-bold text-slate-500 block uppercase">PUBLISHED DATE</span>
                    <span className="text-slate-200 font-mono">{blogPublishDate || 'Draft'}</span>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-1 border-t border-slate-800/30">
                  <button
                    type="button"
                    onClick={() => onPreviewBlog(blog)}
                    className="py-1.5 px-3 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-slate-300 text-[11px] font-semibold rounded-lg flex items-center gap-1 transition-all cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onEditBlog(blog)}
                    className="py-1.5 px-3 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-slate-300 text-[11px] font-semibold rounded-lg flex items-center gap-1 transition-all cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteBlog(blogId)}
                    className="py-1.5 px-2 bg-slate-950 hover:bg-red-950/30 border border-slate-850 hover:border-red-900/55 text-slate-400 hover:text-red-400 text-[11px] font-semibold rounded-lg flex items-center transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              );
            })
          )}
        </div>

      </div>
      )}

    </div>
  );
}
