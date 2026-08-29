/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * App.jsx – Root component with React Router route definitions.
 *
 * Navigation is now URL-based:
 *   /admin               → Dashboard Overview
 *   /admin/projects      → Projects list
 *   /admin/projects/new  → New project form
 *   /admin/projects/edit/:id → Edit project form
 *   /admin/designs       → Design Work
 *   /admin/layouts       → Layout Designs
 *   /admin/blogs         → Blog management
 *   /admin/blogs/new     → New blog form
 *   /admin/blogs/edit/:id → Edit blog form
 *   /admin/inquiries     → Client Inquiries
 */

import React from "react";
import { Routes, Route, Navigate, useNavigate, useOutletContext, useParams, useLocation } from "react-router-dom";

import AdminLayout from "./components/AdminLayout";

// Page-level components
import OverviewTab from "./components/OverviewTab";
import ProjectsListTab from "./components/ProjectsListTab";
import ProjectFormTab from "./components/ProjectFormTab";
import DesignWorkTab from "./components/DesignWork/DesignWorkTab";
import LayoutDesignsTab from "./components/LayoutDesignsTab";
import BlogManagementTab from "./components/BlogManagementTab";
import BlogFormTab from "./components/BlogFormTab";
import InquiriesListTab from "./components/InquiriesListTab";

// ─── Page wrappers that pull shared context from AdminLayout ──────────

function OverviewPage() {
  const ctx = useOutletContext();
  const navigate = useNavigate();
  return (
    <OverviewTab
      projects={ctx.projects}
      blogs={ctx.blogs}
      inquiries={ctx.inquiries}
      designs={ctx.designs}
      layouts={ctx.layouts}
      onNavigateToProjects={() => navigate("/admin/projects")}
      onNavigateToAddProject={() => navigate("/admin/projects/new")}
      onNavigateToBlogs={() => navigate("/admin/blogs")}
      onNavigateToAddBlog={() => navigate("/admin/blogs/new")}
      onNavigateToDesigns={() => navigate("/admin/designs")}
      onNavigateToLayouts={() => navigate("/admin/layouts")}
      onNavigateToInquiries={() => navigate("/admin/inquiries")}
    />
  );
}

function ProjectsListPage() {
  const ctx = useOutletContext();
  const navigate = useNavigate();
  return (
    <ProjectsListTab
      projects={ctx.projects}
      projectsLoading={ctx.projectsLoading}
      onEditProject={(proj) =>
        navigate(`/admin/projects/edit/${proj._id || proj.id}`, { state: { project: proj } })
      }
      onDeleteProject={ctx.handleDeleteProject}
      onAddNewProject={() => navigate("/admin/projects/new")}
    />
  );
}

function ProjectNewPage() {
  const ctx = useOutletContext();
  const navigate = useNavigate();
  return (
    <ProjectFormTab
      projectToEdit={null}
      onSave={ctx.handleSaveProject}
      onCancel={() => navigate("/admin/projects")}
      onBackToDashboard={() => navigate("/admin")}
      isSubmitting={ctx.isSubmittingProject}
    />
  );
}

function ProjectEditPage() {
  const ctx = useOutletContext();
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  // Try location state first, then find from loaded projects
  const projectFromState = location.state?.project;
  const projectFromData = ctx.projects?.find((p) => (p._id || p.id) === id);
  const projectToEdit = projectFromState || projectFromData || null;

  if (!projectToEdit) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
        <p className="text-slate-400 text-sm">Loading project data...</p>
      </div>
    );
  }

  return (
    <ProjectFormTab
      projectToEdit={projectToEdit}
      onSave={ctx.handleSaveProject}
      onCancel={() => navigate("/admin/projects")}
      onBackToDashboard={() => navigate("/admin")}
      isSubmitting={ctx.isSubmittingProject}
    />
  );
}

function DesignWorkPage() {
  const ctx = useOutletContext();
  return <DesignWorkTab triggerToast={ctx.triggerToast} />;
}

function LayoutsPage() {
  const ctx = useOutletContext();
  return (
    <LayoutDesignsTab
      layouts={ctx.layouts}
      onSaveLayout={ctx.handleSaveLayout}
      onDeleteLayout={ctx.handleDeleteLayout}
      triggerToast={ctx.triggerToast}
    />
  );
}

function BlogsListPage() {
  const ctx = useOutletContext();
  const navigate = useNavigate();
  return (
    <BlogManagementTab
      blogs={ctx.blogs}
      blogsLoading={ctx.blogsLoading}
      onAddNewBlog={() => navigate("/admin/blogs/new")}
      onEditBlog={(blog) =>
        navigate(`/admin/blogs/edit/${blog._id || blog.id}`, { state: { blog } })
      }
      onDeleteBlog={ctx.handleDeleteBlog}
      onPreviewBlog={(blog) => {
        ctx.setSelectedBlogForPreview(blog);
        ctx.setIsBlogPreviewOpen(true);
      }}
    />
  );
}

function BlogNewPage() {
  const ctx = useOutletContext();
  const navigate = useNavigate();
  return (
    <BlogFormTab
      blogToEdit={null}
      onSave={ctx.handleSaveBlog}
      onCancel={() => navigate("/admin/blogs")}
      onBackToDashboard={() => navigate("/admin")}
    />
  );
}

function BlogEditPage() {
  const ctx = useOutletContext();
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  const blogFromState = location.state?.blog;
  const blogFromData = ctx.blogs?.find((b) => (b._id || b.id) === id);
  const blogToEdit = blogFromState || blogFromData || null;

  if (!blogToEdit) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
        <p className="text-slate-400 text-sm">Loading blog data...</p>
      </div>
    );
  }

  return (
    <BlogFormTab
      blogToEdit={blogToEdit}
      onSave={ctx.handleSaveBlog}
      onCancel={() => navigate("/admin/blogs")}
      onBackToDashboard={() => navigate("/admin")}
    />
  );
}

function InquiriesPage() {
  const ctx = useOutletContext();
  return (
    <InquiriesListTab
      inquiries={ctx.inquiries}
      onUpdateStatus={ctx.handleUpdateInquiryStatus}
      onDeleteInquiry={ctx.handleDeleteInquiry}
    />
  );
}

// ─── App root ─────────────────────────────────────────────────────────

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin" replace />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<OverviewPage />} />
        <Route path="projects" element={<ProjectsListPage />} />
        <Route path="projects/new" element={<ProjectNewPage />} />
        <Route path="projects/edit/:id" element={<ProjectEditPage />} />
        <Route path="designs" element={<DesignWorkPage />} />
        <Route path="layouts" element={<LayoutsPage />} />
        <Route path="blogs" element={<BlogsListPage />} />
        <Route path="blogs/new" element={<BlogNewPage />} />
        <Route path="blogs/edit/:id" element={<BlogEditPage />} />
        <Route path="inquiries" element={<InquiriesPage />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
