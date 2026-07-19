import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../api/axios';
import DesignList from './DesignList';
import DesignForm from './DesignForm';
import DeleteDialog from './DeleteDialog';

export default function DesignWorkTab({ triggerToast }) {
  const queryClient = useQueryClient();
  const [view, setView] = useState('list');
  const [editingDesign, setEditingDesign] = useState(null);
  const [deleteConfirmDesign, setDeleteConfirmDesign] = useState(null);

  const { data: designs = [], isLoading } = useQuery({
    queryKey: ['designs'],
    queryFn: async () => {
      const response = await axiosInstance.get('/designs');
      const data = response.data;
      return Array.isArray(data) ? data : data?.designs || [];
    },
  });

  const createMutation = useMutation({
    mutationFn: (designData) => axiosInstance.post('/designs', designData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['designs'] });
      if (triggerToast) triggerToast('Design created successfully.');
      setView('list');
      setEditingDesign(null);
    },
    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || 'Failed to create design.';
      if (triggerToast) triggerToast(msg);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => axiosInstance.patch(`/designs/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['designs'] });
      if (triggerToast) triggerToast('Design updated successfully.');
      setView('list');
      setEditingDesign(null);
    },
    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || 'Failed to update design.';
      if (triggerToast) triggerToast(msg);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => axiosInstance.delete(`/designs/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['designs'] });
      if (triggerToast) triggerToast('Design deleted successfully.');
      setDeleteConfirmDesign(null);
    },
    onError: (err) => {
      const msg = err?.response?.data?.message || err?.message || 'Failed to delete design.';
      if (triggerToast) triggerToast(msg);
    },
  });

  const handleAddNew = () => {
    setEditingDesign(null);
    setView('form');
  };

  const handleEdit = (design) => {
    setEditingDesign(design);
    setView('form');
  };

  const handleFormSubmit = (formData) => {
    if (editingDesign) {
      updateMutation.mutate({ id: editingDesign._id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleFormCancel = () => {
    setView('list');
    setEditingDesign(null);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirmDesign) {
      deleteMutation.mutate(deleteConfirmDesign._id);
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-6">
      {view === 'list' ? (
        <DesignList
          designs={designs}
          isLoading={isLoading}
          onAddNew={handleAddNew}
          onEdit={handleEdit}
          onDelete={setDeleteConfirmDesign}
        />
      ) : (
        <DesignForm
          editingDesign={editingDesign}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          triggerToast={triggerToast}
          isSubmitting={isSubmitting}
        />
      )}

      <DeleteDialog
        isOpen={!!deleteConfirmDesign}
        title="Delete Design Post?"
        message={`Are you sure you want to delete "${deleteConfirmDesign?.title}" from the design work portal? This action is permanent.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteConfirmDesign(null)}
      />
    </div>
  );
}
