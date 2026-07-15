/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { INITIAL_PROJECTS } from './data/mockData';
import { INITIAL_BLOGS } from './data/mockBlogs';
import { INITIAL_DESIGNS } from './data/mockDesigns';
import { INITIAL_LAYOUTS } from './data/mockLayouts';
import { INITIAL_INQUIRIES } from './data/mockInquiries';
import AuthScreen from './components/AuthScreen';
import Sidebar from './components/Sidebar';
import OverviewTab from './components/OverviewTab';
import ProjectsListTab from './components/ProjectsListTab';
import ProjectFormTab from './components/ProjectFormTab';
import BlogManagementTab from './components/BlogManagementTab';
import BlogFormTab from './components/BlogFormTab';
import BlogPreviewModal from './components/BlogPreviewModal';
import DesignWorkTab from './components/DesignWorkTab';
import LayoutDesignsTab from './components/LayoutDesignsTab';
import ContactFormTab from './components/ContactFormTab';
import InquiriesListTab from './components/InquiriesListTab';
import ConfirmDialog from './components/ConfirmDialog';
import { Check } from 'lucide-react';

export default function App() {
  // const [adminEmail, setAdminEmail] = useState(null);
  const [admin, setAdmin] = useState(null);
const [checkingAuth, setCheckingAuth] = useState(true);

  const [projects, setProjects] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [designs, setDesigns] = useState([]);
  const [layouts, setLayouts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Projects State
  const [projectToEdit, setProjectToEdit] = useState(null);
  
  // Blogs State
  const [blogToEdit, setBlogToEdit] = useState(null);
  const [isBlogPreviewOpen, setIsBlogPreviewOpen] = useState(false);
  const [selectedBlogForPreview, setSelectedBlogForPreview] = useState(null);
  const [deleteConfirmBlogId, setDeleteConfirmBlogId] = useState(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

const API_URL = import.meta.env.VITE_API_URL;

  // Load Admin Session & Data on Mount
  useEffect(() => {
     const verifyLogin = async () => {
    try {
      const res = await fetch(`${API_URL}/verify-token`, {
        credentials: "include",
      });

      const data = await res.json();

      if (data.success) {
        setAdmin(data.user);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setCheckingAuth(false);
    }
  };

  verifyLogin();

    // Load Projects
    const storedProjects = localStorage.getItem('apex_projects');
    if (storedProjects) {
      setProjects(JSON.parse(storedProjects));
    } else {
      // Seed with initial projects
      setProjects(INITIAL_PROJECTS);
      localStorage.setItem('apex_projects', JSON.stringify(INITIAL_PROJECTS));
    }

    // Load Blogs
    const storedBlogs = localStorage.getItem('apex_blogs');
    if (storedBlogs) {
      setBlogs(JSON.parse(storedBlogs));
    } else {
      // Seed with initial blogs
      setBlogs(INITIAL_BLOGS);
      localStorage.setItem('apex_blogs', JSON.stringify(INITIAL_BLOGS));
    }

    // Load Designs
    const storedDesigns = localStorage.getItem('apex_designs');
    if (storedDesigns) {
      setDesigns(JSON.parse(storedDesigns));
    } else {
      // Seed with initial designs
      setDesigns(INITIAL_DESIGNS);
      localStorage.setItem('apex_designs', JSON.stringify(INITIAL_DESIGNS));
    }

    // Load Layouts
    const storedLayouts = localStorage.getItem('apex_layouts');
    if (storedLayouts) {
      setLayouts(JSON.parse(storedLayouts));
    } else {
      // Seed with initial layouts
      setLayouts(INITIAL_LAYOUTS);
      localStorage.setItem('apex_layouts', JSON.stringify(INITIAL_LAYOUTS));
    }

    // Load Inquiries
    const storedInquiries = localStorage.getItem('apex_inquiries');
    if (storedInquiries) {
      setInquiries(JSON.parse(storedInquiries));
    } else {
      // Seed with initial inquiries
      setInquiries(INITIAL_INQUIRIES);
      localStorage.setItem('apex_inquiries', JSON.stringify(INITIAL_INQUIRIES));
    }
  }, [API_URL]);

  // Sync to local storage on project updates
  const syncProjects = (updatedList) => {
    setProjects(updatedList);
    localStorage.setItem('apex_projects', JSON.stringify(updatedList));
  };

  // Sync to local storage on blog updates
  const syncBlogs = (updatedList) => {
    setBlogs(updatedList);
    localStorage.setItem('apex_blogs', JSON.stringify(updatedList));
  };

  // Sync to local storage on design updates
  const syncDesigns = (updatedList) => {
    setDesigns(updatedList);
    localStorage.setItem('apex_designs', JSON.stringify(updatedList));
  };

  // Sync to local storage on layout updates
  const syncLayouts = (updatedList) => {
    setLayouts(updatedList);
    localStorage.setItem('apex_layouts', JSON.stringify(updatedList));
  };

  // Sync to local storage on inquiry updates
  const syncInquiries = (updatedList) => {
    setInquiries(updatedList);
    localStorage.setItem('apex_inquiries', JSON.stringify(updatedList));
  };

  // Toast notifier
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleLoginSuccess = (user) => {
  setAdmin(user);
  triggerToast("Signed in successfully.");
}

  const handleLogout = async () => {
  try {
    await fetch(`${API_URL}/logout`, {
      method: "POST",
      credentials: "include",
    });

    setAdmin(null);

    setActiveTab("overview");
    setProjectToEdit(null);
    setBlogToEdit(null);
    setIsBlogPreviewOpen(false);
    setSidebarOpen(false);
  } catch (error) {
    console.log(error);
  }
};

  // Project managers
  const handleSaveProject = (savedProj) => {
    let updatedList = [];
    if (projectToEdit) {
      // Editing existing
      updatedList = projects.map((p) => (p.id === savedProj.id ? savedProj : p));
      triggerToast(`Project "${savedProj.title}" updated.`);
    } else {
      // Creating new
      updatedList = [savedProj, ...projects];
      triggerToast(`New project "${savedProj.title}" published.`);
    }

    syncProjects(updatedList);
    setProjectToEdit(null);
    setActiveTab('projects');
  };

  const handleDeleteProject = (projectId) => {
    const pToDelete = projects.find((p) => String(p.id) === String(projectId));
    const updatedList = projects.filter((p) => String(p.id) !== String(projectId));
    syncProjects(updatedList);
    triggerToast(`"${pToDelete?.title || 'Project'}" removed.`);
  };

  const handleEditTrigger = (proj) => {
    setProjectToEdit(proj);
    setActiveTab('add_project');
  };

  // Blog managers
  const handleAddNewBlogTrigger = () => {
    setBlogToEdit(null);
    setActiveTab('add_blog');
  };

  const handleEditBlogTrigger = (blog) => {
    setBlogToEdit(blog);
    setActiveTab('add_blog');
  };

  const handlePreviewBlogTrigger = (blog) => {
    setSelectedBlogForPreview(blog);
    setIsBlogPreviewOpen(true);
  };

  const handleSaveBlog = (savedBlog) => {
    let updatedList = [];
    if (savedBlog.id) {
      // Editing existing
      updatedList = blogs.map((b) => (b.id === savedBlog.id ? savedBlog : b));
      triggerToast(`Blog post "${savedBlog.title}" updated.`);
    } else {
      // Creating new
      const newId = `blog-${Date.now()}`;
      const finalBlog = {
        ...savedBlog,
        id: newId,
        views: Math.floor(Math.random() * 15) + 5 // realistic initial view count
      };
      updatedList = [finalBlog, ...blogs];
      triggerToast(`New blog post "${savedBlog.title}" created.`);
    }

    syncBlogs(updatedList);
    setBlogToEdit(null);
    setActiveTab('blogs');
  };

  const handleDeleteBlog = (blogId) => {
    setDeleteConfirmBlogId(blogId);
  };

  const executeDeleteBlog = (blogId) => {
    const blogToDelete = blogs.find((b) => String(b.id) === String(blogId));
    const updatedList = blogs.filter((b) => String(b.id) !== String(blogId));
    syncBlogs(updatedList);
    triggerToast(`"${blogToDelete?.title || 'Blog'}" successfully removed.`);
  };

  // Design Portfolio managers
  const handleSaveDesign = (savedDesign) => {
    let updatedList = [];
    const exists = designs.some((d) => d.id === savedDesign.id);
    if (exists) {
      updatedList = designs.map((d) => (d.id === savedDesign.id ? savedDesign : d));
      triggerToast(`Design project "${savedDesign.title}" updated successfully.`);
    } else {
      updatedList = [savedDesign, ...designs];
      triggerToast(`New design project "${savedDesign.title}" published!`);
    }
    syncDesigns(updatedList);
  };

  const handleDeleteDesign = (designId) => {
    const designToDelete = designs.find((d) => String(d.id) === String(designId));
    const updatedList = designs.filter((d) => String(d.id) !== String(designId));
    syncDesigns(updatedList);
    triggerToast(`"${designToDelete?.title || 'Design Work'}" successfully removed.`);
  };

  // Layout Design managers
  const handleSaveLayout = (savedLayout) => {
    let updatedList = [];
    const exists = layouts.some((l) => l.id === savedLayout.id);
    if (exists) {
      updatedList = layouts.map((l) => (l.id === savedLayout.id ? savedLayout : l));
      triggerToast(`Layout "${savedLayout.title}" updated successfully.`);
    } else {
      updatedList = [savedLayout, ...layouts];
      triggerToast(`New layout "${savedLayout.title}" successfully published!`);
    }
    syncLayouts(updatedList);
  };

  const handleDeleteLayout = (layoutId) => {
    const layoutToDelete = layouts.find((l) => String(l.id) === String(layoutId));
    const updatedList = layouts.filter((l) => String(l.id) !== String(layoutId));
    syncLayouts(updatedList);
    triggerToast(`"${layoutToDelete?.title || 'Layout Design'}" successfully removed.`);
  };

  // Inquiry managers
  const handleSaveInquiry = (newInq) => {
    const updatedList = [newInq, ...inquiries];
    syncInquiries(updatedList);
    triggerToast('Inquiry received! Check the "Client Inquiries" tab.');
  };

  const handleUpdateInquiryStatus = (id, newStatus) => {
    const updatedList = inquiries.map((i) => (i.id === id ? { ...i, status: newStatus } : i));
    syncInquiries(updatedList);
  };

  const handleDeleteInquiry = (id) => {
    const updatedList = inquiries.filter((i) => i.id !== id);
    syncInquiries(updatedList);
    triggerToast('Inquiry successfully removed.');
  };

  const handleReSeedInquiries = () => {
    syncInquiries(INITIAL_INQUIRIES);
    triggerToast('Demo inquiries loaded successfully.');
  };

  // If not logged in, render Auth Screen
  if (checkingAuth) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
      Checking authentication...
    </div>
  );
}

if (!admin) {
  return <AuthScreen onLoginSuccess={handleLoginSuccess} />;
}

  return (
    <div id="dashboard-app-shell" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row font-sans">
      
      {/* Toast Alert Banner */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-slate-900 border border-slate-800 text-slate-100 py-3 px-5 rounded-xl shadow-xl flex items-center gap-3 z-50 animate-fade-in max-w-sm">
          <div className="w-5 h-5 bg-indigo-500/10 rounded-full flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Sidebar Layout Navigation */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          if (tab !== 'add_project') {
            setProjectToEdit(null); // Clear editing if moving away
          }
          if (tab !== 'add_blog') {
            setBlogToEdit(null); // Clear editing if moving away
          }
        }}
        adminEmail={admin?.email}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        projectsCount={projects.length}
        blogsCount={blogs.length}
        designsCount={designs.length}
        layoutsCount={layouts.length}
        inquiriesCount={inquiries.filter((i) => i.status === 'Unread').length}
      />

      {/* Main View Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto max-w-full">
        
        {/* Tab Switcher Controller */}
        <div id="active-tab-container" className="max-w-6xl mx-auto">
          {activeTab === 'overview' && (
            <OverviewTab
              projects={projects}
              blogs={blogs}
              designs={designs}
              layouts={layouts}
              inquiries={inquiries}
              onNavigateToProjects={() => setActiveTab('projects')}
              onNavigateToAddProject={() => {
                setProjectToEdit(null);
                setActiveTab('add_project');
              }}
              onNavigateToBlogs={() => setActiveTab('blogs')}
              onNavigateToAddBlog={handleAddNewBlogTrigger}
              onNavigateToDesigns={() => setActiveTab('designs')}
              onNavigateToLayouts={() => setActiveTab('layouts')}
              onNavigateToInquiries={() => setActiveTab('inquiries')}
              onNavigateToContactForm={() => setActiveTab('contact_form')}
            />
          )}

          {activeTab === 'contact_form' && (
            <ContactFormTab
              onSubmitInquiry={handleSaveInquiry}
            />
          )}

          {activeTab === 'inquiries' && (
            <InquiriesListTab
              inquiries={inquiries}
              onUpdateStatus={handleUpdateInquiryStatus}
              onDeleteInquiry={handleDeleteInquiry}
              onReSeedInquiries={handleReSeedInquiries}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsListTab
              projects={projects}
              onEditProject={handleEditTrigger}
              onDeleteProject={handleDeleteProject}
              onBack={() => setActiveTab('overview')}
              onAddNewProject={() => {
                setProjectToEdit(null);
                setActiveTab('add_project');
              }}
            />
          )}

          {activeTab === 'add_project' && (
            <ProjectFormTab
              projectToEdit={projectToEdit}
              onSave={handleSaveProject}
              onCancel={() => {
                setProjectToEdit(null);
                setActiveTab('projects');
              }}
              onBackToDashboard={() => {
                setProjectToEdit(null);
                setActiveTab('overview');
              }}
            />
          )}

          {activeTab === 'designs' && (
            <DesignWorkTab
              designs={designs}
              onSaveDesign={handleSaveDesign}
              onDeleteDesign={handleDeleteDesign}
              triggerToast={triggerToast}
            />
          )}

          {activeTab === 'layouts' && (
            <LayoutDesignsTab
              layouts={layouts}
              onSaveLayout={handleSaveLayout}
              onDeleteLayout={handleDeleteLayout}
              triggerToast={triggerToast}
            />
          )}

          {activeTab === 'blogs' && (
            <BlogManagementTab
              blogs={blogs}
              onAddNewBlog={handleAddNewBlogTrigger}
              onEditBlog={handleEditBlogTrigger}
              onDeleteBlog={handleDeleteBlog}
              onPreviewBlog={handlePreviewBlogTrigger}
            />
          )}

          {activeTab === 'add_blog' && (
            <BlogFormTab
              blogToEdit={blogToEdit}
              onSave={handleSaveBlog}
              onCancel={() => {
                setBlogToEdit(null);
                setActiveTab('blogs');
              }}
              onBackToDashboard={() => {
                setBlogToEdit(null);
                setActiveTab('overview');
              }}
            />
          )}
        </div>
      </main>

      {/* Embedded Floating Modals */}
      
      {/* Blog Viewer/Preview Modal */}
      <BlogPreviewModal
        isOpen={isBlogPreviewOpen}
        onClose={() => {
          setIsBlogPreviewOpen(false);
          setSelectedBlogForPreview(null);
        }}
        blog={selectedBlogForPreview}
      />

      <ConfirmDialog
        isOpen={!!deleteConfirmBlogId}
        title="Delete Blog Post?"
        message={`Are you sure you want to delete "${blogs.find(b => b.id === deleteConfirmBlogId)?.title || 'this article'}"? This action cannot be undone.`}
        onConfirm={() => {
          executeDeleteBlog(deleteConfirmBlogId);
          setDeleteConfirmBlogId(null);
        }}
        onCancel={() => setDeleteConfirmBlogId(null)}
      />

    </div>
  );
}
