/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import AuthScreen from "./components/AuthScreen";
import Sidebar from "./components/Sidebar";
import OverviewTab from "./components/OverviewTab";
import ProjectsListTab from "./components/ProjectsListTab";
import ProjectFormTab from "./components/ProjectFormTab";
import BlogManagementTab from "./components/BlogManagementTab";
import BlogFormTab from "./components/BlogFormTab";
import BlogPreviewModal from "./components/BlogPreviewModal";
import DesignWorkTab from "./components/DesignWork/DesignWorkTab";
import LayoutDesignsTab from "./components/LayoutDesignsTab";
import InquiriesListTab from "./components/InquiriesListTab";
import ConfirmDialog from "./components/ConfirmDialog";
import ErrorBoundary from "./components/ErrorBoundary";
import { Check } from "lucide-react";
import axiosInstance from "./api/axios";

export default function App() {
  const [admin, setAdmin] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [activeTab, setActiveTab] = useState("overview");

  // Projects State
  const [projectToEdit, setProjectToEdit] = useState(null);

  // Blogs State
  const [blogToEdit, setBlogToEdit] = useState(null);
  const [isBlogPreviewOpen, setIsBlogPreviewOpen] = useState(false);
  const [selectedBlogForPreview, setSelectedBlogForPreview] = useState(null);
  const [deleteConfirmBlogId, setDeleteConfirmBlogId] = useState(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [search, setSearch] = useState("");
  const queryClient = useQueryClient();

  // Load Admin Session & Data on Mount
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

  // inquiries
  const { data: inquiries = [], isLoading: inquiriesLoading } = useQuery({
    queryKey: ["inquiries"],
    queryFn: async () => {
      const { data } = await axiosInstance.get("/inquiries");
      return Array.isArray(data?.inquiries) ? data.inquiries : [];
    },
  });

  //  project

  const { data: projects = [], isLoading: projectsLoading } = useQuery({
    queryKey: ["projects"],

    queryFn: async () => {
      const { data } = await axiosInstance.get(`/projects?search=${search}`);
      return Array.isArray(data) ? data : [];
    },
  });

  //  designs

  const { data: designs = [] } = useQuery({
    queryKey: ["designs"],

    queryFn: async () => {
      const { data } = await axiosInstance.get("/designs");

      return Array.isArray(data) ? data : data?.designs || [];
    },
  });

  //  layouts

  const { data: layouts = [] } = useQuery({
    queryKey: ["layouts"],

    queryFn: async () => {
      const { data } = await axiosInstance.get("/layouts");

      return Array.isArray(data) ? data : [];
    },
  });

  //  blogs

  const { data: blogs = [], isLoading: blogsLoading } = useQuery({
    queryKey: ["blogs"],

    queryFn: async () => {
      const { data } = await axiosInstance.get(`/blogs?search=${search}`);

      return Array.isArray(data) ? data : [];
    },
  });

  // Sync to local storage on inquiry updates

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
  };

  const handleLogout = async () => {
    try {
      await axiosInstance.post("/logout");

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
  const createProjectMutation = useMutation({
    mutationFn: (project) => {
      return axiosInstance.post("/projects", project);
    },
    
    onSuccess: () => {
      
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });

      triggerToast("Project published.");

      setProjectToEdit(null);
      setActiveTab("projects");
    },

    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || "Failed to create project.";
      triggerToast(msg);
    },
  });

  const updateProjectMutation = useMutation({
    mutationFn: ({ id, data }) => axiosInstance.patch(`/projects/${id}`, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });

      triggerToast("Project updated.");

      setProjectToEdit(null);
      setActiveTab("projects");
    },

    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || "Failed to update project.";
      triggerToast(msg);
    },
  });

  const deleteProjectMutation = useMutation({
    mutationFn: (id) => axiosInstance.delete(`/projects/${id}`),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });

      triggerToast("Project deleted.");
    },

    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || "Failed to delete project.";
      triggerToast(msg);
    },
  });

  const handleSaveProject = (project) => {
    if (projectToEdit) {
      updateProjectMutation.mutate({
        id: projectToEdit._id,
        data: project,
      });
    } else {
      createProjectMutation.mutate(project);
    }
  };

  const handleDeleteProject = (id) => {
    deleteProjectMutation.mutate(id);
  };

  const handleEditTrigger = (proj) => {
    setProjectToEdit(proj);
    setActiveTab("add_project");
  };

  // Blog managers
  const createBlogMutation = useMutation({
    mutationFn: (blog) => {
      return axiosInstance.post("/blogs", blog);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["blogs"],
      });

      triggerToast("Blog post published.");

      setBlogToEdit(null);
      setActiveTab("blogs");
    },

    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || "Failed to create blog.";
      triggerToast(msg);
    },
  });

  const updateBlogMutation = useMutation({
    mutationFn: ({ id, data }) => axiosInstance.patch(`/blogs/${id}`, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["blogs"],
      });

      triggerToast("Blog post updated.");

      setBlogToEdit(null);
      setActiveTab("blogs");
    },

    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || "Failed to update blog.";
      triggerToast(msg);
    },
  });

  const deleteBlogMutation = useMutation({
    mutationFn: (id) => axiosInstance.delete(`/blogs/${id}`),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["blogs"],
      });

      triggerToast("Blog post deleted.");
    },

    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || "Failed to delete blog.";
      triggerToast(msg);
    },
  });

  const handleAddNewBlogTrigger = () => {
    setBlogToEdit(null);
    setActiveTab("add_blog");
  };

  const handleEditBlogTrigger = (blog) => {
    setBlogToEdit(blog);
    setActiveTab("add_blog");
  };

  const handlePreviewBlogTrigger = (blog) => {
    setSelectedBlogForPreview(blog);
    setIsBlogPreviewOpen(true);
  };

  const handleSaveBlog = (blog) => {
    const { _id, createdAt, updatedAt, views, ...cleanData } = blog;

    if (blogToEdit) {
      updateBlogMutation.mutate({ id: blogToEdit._id, data: cleanData });
    } else {
      createBlogMutation.mutate(cleanData);
    }
  };

  const handleDeleteBlog = (blogId) => {
    setDeleteConfirmBlogId(blogId);
  };

  const executeDeleteBlog = (blogId) => {
    deleteBlogMutation.mutate(blogId);
  };

  // Layout Design managers
  const createLayoutMutation = useMutation({
    mutationFn: (layout) => {
      return axiosInstance.post("/layouts", layout);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["layouts"],
      });

      triggerToast("New layout successfully published!");

      setActiveTab("layouts");
    },

    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || "Failed to create layout.";
      triggerToast(msg);
    },
  });

  const updateLayoutMutation = useMutation({
    mutationFn: ({ id, data }) => axiosInstance.patch(`/layouts/${id}`, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["layouts"],
      });

      triggerToast("Layout updated successfully.");

      setActiveTab("layouts");
    },

    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || "Failed to update layout.";
      triggerToast(msg);
    },
  });

  const deleteLayoutMutation = useMutation({
    mutationFn: (id) => axiosInstance.delete(`/layouts/${id}`),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["layouts"],
      });

      triggerToast("Layout design successfully removed.");
    },

    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || "Failed to delete layout.";
      triggerToast(msg);
    },
  });

  const handleSaveLayout = (payload, id) => {
    if (id) {
      updateLayoutMutation.mutate({ id, data: payload });
    } else {
      createLayoutMutation.mutate(payload);
    }
  };

  const handleDeleteLayout = (layoutId) => {
    deleteLayoutMutation.mutate(layoutId);
  };

  // Inquiry managers
  const updateInquiryMutation = useMutation({
    mutationFn: ({ id, status }) =>
      axiosInstance.patch(`/inquiries/${id}`, {
        status,
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["inquiries"],
      });

      triggerToast("Status updated.");
    },

    onError: (err) => {
      console.log(err);
    },
  });

  const handleUpdateInquiryStatus = (id, newStatus) => {
    updateInquiryMutation.mutate({
      id,
      status: newStatus,
    });
  };

  const deleteInquiryMutation = useMutation({
    mutationFn: (id) => axiosInstance.delete(`/inquiries/${id}`),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["inquiries"],
      });

      triggerToast("Inquiry deleted.");
    },

    onError: (err) => {
      console.log(err);
    },
  });

  const handleDeleteInquiry = (id) => {
    deleteInquiryMutation.mutate(id);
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
    <div
      id="dashboard-app-shell"
      className="min-h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row font-sans"
    >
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
          if (tab !== "add_project") {
            setProjectToEdit(null); // Clear editing if moving away
          }
          if (tab !== "add_blog") {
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
        inquiriesCount={Array.isArray(inquiries) ? inquiries.filter((i) => i?.status === "Unread").length : 0}
      />

      {/* Main View Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto max-w-full">
        {/* Tab Switcher Controller */}
        <div id="active-tab-container" className="max-w-6xl mx-auto">
          {activeTab === "overview" && (
            <ErrorBoundary>
              <OverviewTab
                projects={projects}
                blogs={blogs}
                inquiries={inquiries}
                designs={designs}
                layouts={layouts}
                onNavigateToProjects={() => setActiveTab("projects")}
                onNavigateToAddProject={() => {
                  setProjectToEdit(null);
                  setActiveTab("add_project");
                }}
                onNavigateToBlogs={() => setActiveTab("blogs")}
                onNavigateToAddBlog={handleAddNewBlogTrigger}
                onNavigateToDesigns={() => setActiveTab("designs")}
                onNavigateToLayouts={() => setActiveTab("layouts")}
                onNavigateToInquiries={() => setActiveTab("inquiries")}
              />
            </ErrorBoundary>
          )}

          {activeTab === "inquiries" && (
            <ErrorBoundary>
              <InquiriesListTab
                inquiries={inquiries}
                onUpdateStatus={handleUpdateInquiryStatus}
                onDeleteInquiry={handleDeleteInquiry}
              />
            </ErrorBoundary>
          )}

          {activeTab === "projects" && (
            <ErrorBoundary>
              <ProjectsListTab
                projects={projects}
                Search={search}
                setSearch={setSearch}
                projectsLoading={projectsLoading}
                onEditProject={handleEditTrigger}
                onDeleteProject={handleDeleteProject}
                onBack={() => setActiveTab("overview")}
                onAddNewProject={() => {
                  setProjectToEdit(null);
                  setActiveTab("add_project");
                }}
              />
            </ErrorBoundary>
          )}

          {activeTab === "add_project" && (
            <ErrorBoundary>
              <ProjectFormTab
                projectToEdit={projectToEdit}
                onSave={handleSaveProject}
                onCancel={() => {
                  setProjectToEdit(null);
                  setActiveTab("projects");
                }}
                onBackToDashboard={() => {
                  setProjectToEdit(null);
                  setActiveTab("overview");
                }}
                isSubmitting={createProjectMutation.isPending || updateProjectMutation.isPending}
              />
            </ErrorBoundary>
          )}

          {activeTab === "designs" && (
            <ErrorBoundary>
              <DesignWorkTab
                triggerToast={triggerToast}
              />
            </ErrorBoundary>
          )}

          {activeTab === "layouts" && (
            <ErrorBoundary>
              <LayoutDesignsTab
                layouts={layouts}
                onSaveLayout={handleSaveLayout}
                onDeleteLayout={handleDeleteLayout}
                triggerToast={triggerToast}
                isSubmitting={createLayoutMutation.isPending || updateLayoutMutation.isPending}
              />
            </ErrorBoundary>
          )}

          {activeTab === "blogs" && (
            <ErrorBoundary>
              <BlogManagementTab
                blogs={blogs}
                blogsLoading={blogsLoading}
                onAddNewBlog={handleAddNewBlogTrigger}
                onEditBlog={handleEditBlogTrigger}
                onDeleteBlog={handleDeleteBlog}
                onPreviewBlog={handlePreviewBlogTrigger}
              />
            </ErrorBoundary>
          )}

          {activeTab === "add_blog" && (
            <ErrorBoundary>
              <BlogFormTab
                blogToEdit={blogToEdit}
                onSave={handleSaveBlog}
                onCancel={() => {
                  setBlogToEdit(null);
                  setActiveTab("blogs");
                }}
                onBackToDashboard={() => {
                  setBlogToEdit(null);
                  setActiveTab("overview");
                }}
                isSubmitting={createBlogMutation.isPending || updateBlogMutation.isPending}
              />
            </ErrorBoundary>
          )}
        </div>
      </main>

      {/* Embedded Floating Modals */}

      {/* Blog Viewer/Preview Modal */}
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

      <ConfirmDialog
        isOpen={!!deleteConfirmBlogId}
        title="Delete Blog Post?"
        message={`Are you sure you want to delete "${(Array.isArray(blogs) ? blogs.find((b) => b?._id === deleteConfirmBlogId)?.title : null) || "this article"}"? This action cannot be undone.`}
        onConfirm={() => {
          executeDeleteBlog(deleteConfirmBlogId);
          setDeleteConfirmBlogId(null);
        }}
        onCancel={() => setDeleteConfirmBlogId(null)}
      />
    </div>
  );
}
