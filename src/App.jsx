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
import DesignWorkTab from "./components/DesignWorkTab";
import LayoutDesignsTab from "./components/LayoutDesignsTab";
import ContactFormTab from "./components/ContactFormTab";
import InquiriesListTab from "./components/InquiriesListTab";
import ConfirmDialog from "./components/ConfirmDialog";
import { Check } from "lucide-react";
import axiosInstance from "./api/axios";

export default function App() {
  const [admin, setAdmin] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [blogs, setBlogs] = useState([]);
  const [designs, setDesigns] = useState([]);
  const [layouts, setLayouts] = useState([]);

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
      return data.inquiries;
    },
  });

  //  project

  const { data: projects = [], isLoading: projectsLoading } = useQuery({
    queryKey: ["projects", search],

    queryFn: async () => {
      const { data } = await axiosInstance.get(`/projects?search=${search}`);

      return data;
    },
  });

  // Sync to local storage on blog updates
  const syncBlogs = (updatedList) => {
    setBlogs(updatedList);
    localStorage.setItem("apex_blogs", JSON.stringify(updatedList));
  };

  // Sync to local storage on design updates
  const syncDesigns = (updatedList) => {
    setDesigns(updatedList);
    localStorage.setItem("apex_designs", JSON.stringify(updatedList));
  };

  // Sync to local storage on layout updates
  const syncLayouts = (updatedList) => {
    setLayouts(updatedList);
    localStorage.setItem("apex_layouts", JSON.stringify(updatedList));
  };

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
      axiosInstance.post("/projects", project)
      console.log(project);   // <-- What does THIS print?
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
        views: Math.floor(Math.random() * 15) + 5, // realistic initial view count
      };
      updatedList = [finalBlog, ...blogs];
      triggerToast(`New blog post "${savedBlog.title}" created.`);
    }

    syncBlogs(updatedList);
    setBlogToEdit(null);
    setActiveTab("blogs");
  };

  const handleDeleteBlog = (blogId) => {
    setDeleteConfirmBlogId(blogId);
  };

  const executeDeleteBlog = (blogId) => {
    const blogToDelete = blogs.find((b) => String(b.id) === String(blogId));
    const updatedList = blogs.filter((b) => String(b.id) !== String(blogId));
    syncBlogs(updatedList);
    triggerToast(`"${blogToDelete?.title || "Blog"}" successfully removed.`);
  };

  // Design Portfolio managers
  const handleSaveDesign = (savedDesign) => {
    let updatedList = [];
    const exists = designs.some((d) => d.id === savedDesign.id);
    if (exists) {
      updatedList = designs.map((d) =>
        d.id === savedDesign.id ? savedDesign : d,
      );
      triggerToast(
        `Design project "${savedDesign.title}" updated successfully.`,
      );
    } else {
      updatedList = [savedDesign, ...designs];
      triggerToast(`New design project "${savedDesign.title}" published!`);
    }
    syncDesigns(updatedList);
  };

  const handleDeleteDesign = (designId) => {
    const designToDelete = designs.find(
      (d) => String(d.id) === String(designId),
    );
    const updatedList = designs.filter(
      (d) => String(d.id) !== String(designId),
    );
    syncDesigns(updatedList);
    triggerToast(
      `"${designToDelete?.title || "Design Work"}" successfully removed.`,
    );
  };

  // Layout Design managers
  const handleSaveLayout = (savedLayout) => {
    let updatedList = [];
    const exists = layouts.some((l) => l.id === savedLayout.id);
    if (exists) {
      updatedList = layouts.map((l) =>
        l.id === savedLayout.id ? savedLayout : l,
      );
      triggerToast(`Layout "${savedLayout.title}" updated successfully.`);
    } else {
      updatedList = [savedLayout, ...layouts];
      triggerToast(`New layout "${savedLayout.title}" successfully published!`);
    }
    syncLayouts(updatedList);
  };

  const handleDeleteLayout = (layoutId) => {
    const layoutToDelete = layouts.find(
      (l) => String(l.id) === String(layoutId),
    );
    const updatedList = layouts.filter(
      (l) => String(l.id) !== String(layoutId),
    );
    syncLayouts(updatedList);
    triggerToast(
      `"${layoutToDelete?.title || "Layout Design"}" successfully removed.`,
    );
  };

  // Inquiry managers
  const saveInquiryMutation = useMutation({
    mutationFn: (newInquiry) => axiosInstance.post("/inquiries", newInquiry),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["inquiries"],
      });

      triggerToast("Inquiry received!");
    },

    onError: (err) => {
      console.log(err);
    },
  });

  const handleSaveInquiry = (newInq) => {
    saveInquiryMutation.mutate(newInq);
  };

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
        inquiriesCount={inquiries.filter((i) => i.status === "Unread").length}
      />

      {/* Main View Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto max-w-full">
        {/* Tab Switcher Controller */}
        <div id="active-tab-container" className="max-w-6xl mx-auto">
          {activeTab === "overview" && (
            <OverviewTab
              projects={projects}
              blogs={blogs}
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
              onNavigateToContactForm={() => setActiveTab("contact_form")}
            />
          )}

          {activeTab === "contact_form" && (
            <ContactFormTab onSubmitInquiry={handleSaveInquiry} />
          )}

          {activeTab === "inquiries" && (
            <InquiriesListTab
              inquiries={inquiries}
              onUpdateStatus={handleUpdateInquiryStatus}
              onDeleteInquiry={handleDeleteInquiry}
            />
          )}

          {activeTab === "projects" && (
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
          )}

          {activeTab === "add_project" && (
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
          )}

          {activeTab === "designs" && (
            <DesignWorkTab
              designs={designs}
              onSaveDesign={handleSaveDesign}
              onDeleteDesign={handleDeleteDesign}
              triggerToast={triggerToast}
            />
          )}

          {activeTab === "layouts" && (
            <LayoutDesignsTab
              layouts={layouts}
              onSaveLayout={handleSaveLayout}
              onDeleteLayout={handleDeleteLayout}
              triggerToast={triggerToast}
            />
          )}

          {activeTab === "blogs" && (
            <BlogManagementTab
              blogs={blogs}
              onAddNewBlog={handleAddNewBlogTrigger}
              onEditBlog={handleEditBlogTrigger}
              onDeleteBlog={handleDeleteBlog}
              onPreviewBlog={handlePreviewBlogTrigger}
            />
          )}

          {activeTab === "add_blog" && (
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
        message={`Are you sure you want to delete "${blogs.find((b) => b.id === deleteConfirmBlogId)?.title || "this article"}"? This action cannot be undone.`}
        onConfirm={() => {
          executeDeleteBlog(deleteConfirmBlogId);
          setDeleteConfirmBlogId(null);
        }}
        onCancel={() => setDeleteConfirmBlogId(null)}
      />
    </div>
  );
}
