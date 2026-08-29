/**
 * AdminLayout – Wraps all authenticated admin routes.
 *
 * Handles:
 *  - Auth verification (token check on mount)
 *  - Data queries (projects, blogs, designs, layouts, inquiries)
 *  - All CRUD mutation handlers
 *  - Toast notifications
 *  - Sidebar + modals
 *
 * Unauthenticated users are redirected to the login screen.
 * Once authenticated, the current URL determines the active page.
 */

import React, { useState, useEffect, useCallback } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Check } from "lucide-react";

import AuthScreen from "./AuthScreen";
import Sidebar from "./Sidebar";
import BlogPreviewModal from "./BlogPreviewModal";
import ConfirmDialog from "./ConfirmDialog";
import ErrorBoundary from "./ErrorBoundary";
import axiosInstance from "../api/axios";

export default function AdminLayout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // ── Auth ─────────────────────────────────────────────────────────────
  const [admin, setAdmin] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const verifyLogin = async () => {
      try {
        const { data } = await axiosInstance.get("/verify-token");
        if (data.success) {
          setAdmin(data.user);
        }
      } catch {
        setAdmin(null);
      } finally {
        setCheckingAuth(false);
      }
    };
    verifyLogin();
  }, []);

  // ── Toast ────────────────────────────────────────────────────────────
  const [toastMessage, setToastMessage] = useState(null);
  const triggerToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  }, []);

  // ── Shared UI state ──────────────────────────────────────────────────
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Blog preview & delete confirm modals (used across routes)
  const [isBlogPreviewOpen, setIsBlogPreviewOpen] = useState(false);
  const [selectedBlogForPreview, setSelectedBlogForPreview] = useState(null);
  const [deleteConfirmBlogId, setDeleteConfirmBlogId] = useState(null);

  // ── Data Queries ─────────────────────────────────────────────────────
  const { data: inquiries = [], isLoading: inquiriesLoading } = useQuery({
    queryKey: ["inquiries"],
    queryFn: async () => {
      const { data } = await axiosInstance.get("/inquiries");
      return Array.isArray(data?.inquiries) ? data.inquiries : [];
    },
  });

  const { data: projects = [], isLoading: projectsLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data } = await axiosInstance.get("/projects");
      return Array.isArray(data) ? data : [];
    },
  });

  const { data: designs = [] } = useQuery({
    queryKey: ["designs"],
    queryFn: async () => {
      const { data } = await axiosInstance.get("/designs");
      return Array.isArray(data) ? data : data?.designs || [];
    },
  });

  const { data: layouts = [] } = useQuery({
    queryKey: ["layouts"],
    queryFn: async () => {
      const { data } = await axiosInstance.get("/layouts");
      return Array.isArray(data) ? data : [];
    },
  });

  const { data: blogs = [], isLoading: blogsLoading } = useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      const { data } = await axiosInstance.get("/blogs");
      return Array.isArray(data) ? data : [];
    },
  });

  // ── Auth handlers ────────────────────────────────────────────────────
  const handleLoginSuccess = useCallback(
    (user) => {
      setAdmin(user);
      triggerToast("Signed in successfully.");
    },
    [triggerToast]
  );

  const handleLogout = useCallback(async () => {
    try {
      await axiosInstance.post("/logout");
      setAdmin(null);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }, [navigate]);

  // ── Project CRUD ─────────────────────────────────────────────────────
  const createProjectMutation = useMutation({
    mutationFn: (project) => axiosInstance.post("/projects", project),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      triggerToast("Project published.");
      navigate("/admin/projects");
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to create project.";
      triggerToast(msg);
    },
  });

  const updateProjectMutation = useMutation({
    mutationFn: ({ id, data }) => axiosInstance.patch(`/projects/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      triggerToast("Project updated.");
      navigate("/admin/projects");
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to update project.";
      triggerToast(msg);
    },
  });

  const deleteProjectMutation = useMutation({
    mutationFn: (id) => axiosInstance.delete(`/projects/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      triggerToast("Project deleted.");
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to delete project.";
      triggerToast(msg);
    },
  });

  const handleSaveProject = useCallback(
    (project) => {
      if (project._id) {
        updateProjectMutation.mutate({ id: project._id, data: project });
      } else {
        createProjectMutation.mutate(project);
      }
    },
    [createProjectMutation, updateProjectMutation]
  );

  const handleDeleteProject = useCallback(
    (id) => deleteProjectMutation.mutate(id),
    [deleteProjectMutation]
  );

  // ── Blog CRUD ────────────────────────────────────────────────────────
  const createBlogMutation = useMutation({
    mutationFn: (blog) => axiosInstance.post("/blogs", blog),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      triggerToast("Blog post published.");
      navigate("/admin/blogs");
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message || err?.message || "Failed to create blog.";
      triggerToast(msg);
    },
  });

  const updateBlogMutation = useMutation({
    mutationFn: ({ id, data }) => axiosInstance.patch(`/blogs/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      triggerToast("Blog post updated.");
      navigate("/admin/blogs");
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to update blog.";
      triggerToast(msg);
    },
  });

  const deleteBlogMutation = useMutation({
    mutationFn: (id) => axiosInstance.delete(`/blogs/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      triggerToast("Blog post deleted.");
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message || err?.message || "Failed to delete blog.";
      triggerToast(msg);
    },
  });

  const handleSaveBlog = useCallback(
    (blog) => {
      const { _id, createdAt, updatedAt, views, ...cleanData } = blog;
      if (_id) {
        updateBlogMutation.mutate({ id: _id, data: cleanData });
      } else {
        createBlogMutation.mutate(cleanData);
      }
    },
    [createBlogMutation, updateBlogMutation]
  );

  const handleDeleteBlog = useCallback(
    (id) => deleteBlogMutation.mutate(id),
    [deleteBlogMutation]
  );

  const executeDeleteBlog = useCallback(
    (blogId) => deleteBlogMutation.mutate(blogId),
    [deleteBlogMutation]
  );

  // ── Layout CRUD ──────────────────────────────────────────────────────
  const createLayoutMutation = useMutation({
    mutationFn: (layout) => axiosInstance.post("/layouts", layout),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["layouts"] });
      triggerToast("New layout successfully published!");
      navigate("/admin/layouts");
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to create layout.";
      triggerToast(msg);
    },
  });

  const updateLayoutMutation = useMutation({
    mutationFn: ({ id, data }) => axiosInstance.patch(`/layouts/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["layouts"] });
      triggerToast("Layout updated successfully.");
      navigate("/admin/layouts");
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to update layout.";
      triggerToast(msg);
    },
  });

  const deleteLayoutMutation = useMutation({
    mutationFn: (id) => axiosInstance.delete(`/layouts/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["layouts"] });
      triggerToast("Layout design successfully removed.");
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to delete layout.";
      triggerToast(msg);
    },
  });

  const handleSaveLayout = useCallback(
    (payload, id) => {
      if (id) {
        updateLayoutMutation.mutate({ id, data: payload });
      } else {
        createLayoutMutation.mutate(payload);
      }
    },
    [createLayoutMutation, updateLayoutMutation]
  );

  const handleDeleteLayout = useCallback(
    (layoutId) => deleteLayoutMutation.mutate(layoutId),
    [deleteLayoutMutation]
  );

  // ── Inquiry CRUD ─────────────────────────────────────────────────────
  const updateInquiryMutation = useMutation({
    mutationFn: ({ id, status }) =>
      axiosInstance.patch(`/inquiries/${id}`, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
      triggerToast("Status updated.");
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const handleUpdateInquiryStatus = useCallback(
    (id, newStatus) => updateInquiryMutation.mutate({ id, status: newStatus }),
    [updateInquiryMutation]
  );

  const deleteInquiryMutation = useMutation({
    mutationFn: (id) => axiosInstance.delete(`/inquiries/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
      triggerToast("Inquiry deleted.");
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const handleDeleteInquiry = useCallback(
    (id) => deleteInquiryMutation.mutate(id),
    [deleteInquiryMutation]
  );

  // ── Auth gating ──────────────────────────────────────────────────────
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

  // ── Render ───────────────────────────────────────────────────────────
  return (
    <div
      id="dashboard-app-shell"
      className="min-h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row font-sans"
    >
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-slate-900 border border-slate-800 text-slate-100 py-3 px-5 rounded-xl shadow-xl flex items-center gap-3 z-50 animate-fade-in max-w-sm">
          <div className="w-5 h-5 bg-indigo-500/10 rounded-full flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Sidebar */}
      <Sidebar
        adminEmail={admin?.email}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen((v) => !v)}
        projectsCount={projects.length}
        blogsCount={blogs.length}
        designsCount={designs.length}
        layoutsCount={layouts.length}
        inquiriesCount={
          Array.isArray(inquiries)
            ? inquiries.filter((i) => i?.status === "Unread").length
            : 0
        }
      />

      {/* Main content – route outlet */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto max-w-full">
        <div id="active-tab-container" className="max-w-6xl mx-auto">
          <ErrorBoundary>
            <Outlet
              context={{
                // data
                projects,
                projectsLoading,
                blogs,
                blogsLoading,
                designs,
                layouts,
                inquiries,
                inquiriesLoading,
                // handlers
                handleSaveProject,
                handleDeleteProject,
                handleSaveBlog,
                handleDeleteBlog,
                handleSaveLayout,
                handleDeleteLayout,
                handleUpdateInquiryStatus,
                handleDeleteInquiry,
                // submission states
                isSubmittingProject: createProjectMutation.isPending || updateProjectMutation.isPending,
                isSubmittingBlog: createBlogMutation.isPending || updateBlogMutation.isPending,
                // modals
                isBlogPreviewOpen,
                setIsBlogPreviewOpen,
                selectedBlogForPreview,
                setSelectedBlogForPreview,
                deleteConfirmBlogId,
                setDeleteConfirmBlogId,
                executeDeleteBlog,
                // toast
                triggerToast,
                // sidebar
                sidebarOpen,
                setSidebarOpen,
              }}
            />
          </ErrorBoundary>
        </div>
      </main>

      {/* Blog Preview Modal */}
      <ErrorBoundary>
        <BlogPreviewModal
          isOpen={isBlogPreviewOpen}
          onClose={() => {
            setIsBlogPreviewOpen(false);
            setSelectedBlogForPreview(null);
          }}
          blog={selectedBlogForPreview}
        />
      </ErrorBoundary>

      {/* Blog Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteConfirmBlogId}
        title="Delete Blog Post?"
        message={`Are you sure you want to delete "${
          (Array.isArray(blogs)
            ? blogs.find((b) => b?._id === deleteConfirmBlogId)?.title
            : null) || "this article"
        }"? This action cannot be undone.`}
        onConfirm={() => {
          executeDeleteBlog(deleteConfirmBlogId);
          setDeleteConfirmBlogId(null);
        }}
        onCancel={() => setDeleteConfirmBlogId(null)}
      />
    </div>
  );
}
