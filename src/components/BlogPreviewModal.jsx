/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  X, 
  User, 
  Calendar, 
  Clock, 
  Tag, 
  Globe, 
  Layout, 
  Bookmark,
  Share2,
  FileText
} from 'lucide-react';

export default function BlogPreviewModal({ isOpen, onClose, blog }) {
  if (!isOpen || !blog) return null;

  return (
    <div id="blog-preview-modal-overlay" className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        id="blog-preview-modal-content" 
        className="relative bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-fade-in"
      >
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-950/40 border border-indigo-900/50 px-2.5 py-1 rounded-lg">
              Live Preview
            </span>
            <span className="text-[11px] text-slate-400 italic">
              (How it renders to your active visitors)
            </span>
          </div>
          <button 
            type="button" 
            onClick={onClose}
            className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto">
          
          {/* Main Hero Header */}
          <div className="relative w-full h-[280px] bg-slate-950 overflow-hidden">
            {blog.thumbnail ? (
              <img 
                src={typeof blog.thumbnail === 'object' ? blog.thumbnail.url : blog.thumbnail} 
                alt={typeof blog.thumbnail === 'object' ? (blog.thumbnail.alt || blog.title) : blog.title} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-60"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 bg-slate-950/90">
                <FileText className="w-12 h-12 text-slate-600 mb-2 opacity-30" />
                <span className="text-xs uppercase tracking-wider font-semibold">No Image Uploaded</span>
              </div>
            )}
            
            {/* Ambient vignette gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent"></div>
            
            {/* Hero Overlaid Info */}
            <div className="absolute bottom-6 left-6 right-6 space-y-3">
              {blog.category && (
                <span className="inline-block px-2.5 py-0.5 bg-indigo-500 hover:bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider rounded">
                  {blog.category}
                </span>
              )}
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight max-w-3xl">
                {blog.title}
              </h1>
            </div>
          </div>

          {/* Reader Content Area */}
          <div className="p-6 md:p-8 space-y-8 max-w-3xl mx-auto">
            
            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-slate-800/80 pb-5 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-750 flex items-center justify-center text-slate-300 overflow-hidden">
                  {typeof blog.author === 'object' && blog.author.avatar ? (
                    <img src={blog.author.avatar} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-3.5 h-3.5" />
                  )}
                </div>
                <span className="font-semibold text-slate-200">
                  {typeof blog.author === 'object' ? blog.author.name : blog.author}
                </span>
                {typeof blog.author === 'object' && blog.author.designation && (
                  <span className="text-[10px] text-slate-500 hidden sm:inline">({blog.author.designation})</span>
                )}
              </div>

              {blog.publishDate && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{blog.publishDate}</span>
                </div>
              )}

              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-indigo-400" />
                <span>{blog.readTime || '5 min read'}</span>
              </div>

              {blog.featured && (
                <div className="flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest">
                  <Bookmark className="w-3 h-3 fill-indigo-400" />
                  <span>Featured</span>
                </div>
              )}
            </div>

            {/* Excerpt panel */}
            {blog.excerpt && (
              <p className="text-sm md:text-base text-slate-300 italic font-medium leading-relaxed bg-slate-950/30 p-4 border-l-2 border-l-slate-700 rounded-r-xl">
                {blog.excerpt}
              </p>
            )}

            {/* Render Block Content */}
            <div className="space-y-6">
              {blog.content && blog.content.length > 0 ? (
                blog.content.map((block, idx) => {
                  switch (block.type) {
                    case 'heading':
                      return (
                        <h2 key={idx} className="text-lg md:text-xl font-bold text-white tracking-tight pt-3">
                          {block.text}
                        </h2>
                      );
                    case 'paragraph':
                      return (
                        <p key={idx} className="text-xs md:text-sm text-slate-300 leading-relaxed font-normal whitespace-pre-line">
                          {block.text}
                        </p>
                      );
                    case 'image':
                      return block.url ? (
                        <div key={idx} className="my-6 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 max-h-[350px]">
                          <img 
                            src={block.url} 
                            alt="Article Element" 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : null;
                    case 'quote':
                      return (
                        <blockquote key={idx} className="my-6 border-l-4 border-indigo-500 pl-4 py-1 italic text-slate-300 bg-slate-950/40 p-4 rounded-r-xl text-xs md:text-sm">
                          {block.text}
                        </blockquote>
                      );
                    case 'divider':
                      return (
                        <hr key={idx} className="border-slate-800/80 my-8" />
                      );
                    case 'list':
                      return (
                        <ul key={idx} className="list-none space-y-2 pl-2">
                          {block.items && block.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300 leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 mt-2"></span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    case 'code':
                      return (
                        <div key={idx} className="my-4 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                          {block.language && (
                            <div className="px-4 py-1.5 bg-slate-900 border-b border-slate-800 text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                              {block.language}
                            </div>
                          )}
                          <pre className="p-4 overflow-x-auto">
                            <code className="text-xs font-mono text-slate-200 leading-relaxed whitespace-pre">{block.code}</code>
                          </pre>
                        </div>
                      );
                    case 'video':
                      return block.url ? (
                        <div key={idx} className="my-6 aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
                          <iframe
                            src={block.url.replace('watch?v=', 'embed/')}
                            title="Video"
                            className="w-full h-full"
                            allowFullScreen
                          ></iframe>
                        </div>
                      ) : null;
                    case 'callout':
                      return (
                        <div key={idx} className={`my-4 p-4 rounded-xl border text-xs md:text-sm leading-relaxed ${
                          block.style === 'warning' ? 'bg-amber-950/20 border-amber-800/40 text-amber-300' :
                          block.style === 'success' ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300' :
                          block.style === 'danger' ? 'bg-red-950/20 border-red-800/40 text-red-300' :
                          'bg-indigo-950/20 border-indigo-800/40 text-indigo-300'
                        }`}>
                          <div className="flex items-start gap-2">
                            <span className="font-bold text-sm shrink-0">
                              {block.style === 'warning' ? '⚠' : block.style === 'success' ? '✓' : block.style === 'danger' ? '✗' : 'ℹ'}
                            </span>
                            <span>{block.text}</span>
                          </div>
                        </div>
                      );
                    case 'button':
                      return (
                        <div key={idx} className="my-4">
                          <a
                            href={block.url}
                            className="inline-block py-2.5 px-5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-colors shadow-lg shadow-indigo-950/35"
                          >
                            {block.text || 'Learn More'}
                          </a>
                        </div>
                      );
                    case 'table':
                      return (
                        <div key={idx} className="my-6 overflow-x-auto border border-slate-800 rounded-xl">
                          <table className="w-full text-left text-xs md:text-sm">
                            {block.headers && block.headers.length > 0 && (
                              <thead>
                                <tr className="bg-slate-900 border-b border-slate-800">
                                  {block.headers.map((header, hIdx) => (
                                    <th key={hIdx} className="px-4 py-2.5 font-bold text-slate-300 uppercase tracking-wider">{header}</th>
                                  ))}
                                </tr>
                              </thead>
                            )}
                            <tbody>
                              {(block.rows || []).map((row, rIdx) => (
                                <tr key={rIdx} className="border-b border-slate-800/50 last:border-0">
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx} className="px-4 py-2.5 text-slate-300">{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    default:
                      return null;
                  }
                })
              ) : (
                <p className="text-xs text-slate-500 italic text-center py-6">No body content built yet.</p>
              )}
            </div>

            {/* Tags row */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="border-t border-slate-800/80 pt-6 space-y-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" />
                  <span>TAGS:</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {blog.tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-1 bg-slate-950 border border-slate-800 text-slate-400 text-[10px] font-semibold rounded-lg"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Meta/SEO Insights */}
            <div className="border-t border-slate-800/60 pt-6 mt-6 bg-slate-950/20 p-5 rounded-2xl border border-slate-800/60">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                <Globe className="w-3.5 h-3.5 text-indigo-400" />
                <span>SEO Indexing Mock Insights</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] text-slate-400 leading-relaxed">
                <div className="space-y-1">
                  <span className="font-semibold text-slate-300">Meta Title:</span>
                  <p className="font-mono bg-slate-950 p-2 rounded border border-slate-850 truncate">{blog.seo?.metaTitle || blog.title}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-300">Keywords:</span>
                  <p className="font-mono bg-slate-950 p-2 rounded border border-slate-850 truncate">{blog.seo?.keywords || 'N/A'}</p>
                </div>
                <div className="md:col-span-2 space-y-1">
                  <span className="font-semibold text-slate-300">Meta Description:</span>
                  <p className="font-mono bg-slate-950 p-2 rounded border border-slate-850 text-slate-300 line-clamp-2">{blog.seo?.metaDescription || 'No custom description configured'}</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/40 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-lg shadow-indigo-950/35"
          >
            Close Preview
          </button>
        </div>

      </div>
    </div>
  );
}
