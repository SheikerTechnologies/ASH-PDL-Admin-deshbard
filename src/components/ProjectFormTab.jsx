import { useCallback } from 'react';
import { Home, ArrowLeft, AlertCircle, ClipboardList, BedDouble } from 'lucide-react';
import useProjectForm from '../hooks/useProjectForm';
import BasicInformationTab from './project-form/BasicInformationTab';
import AdditionalInformationTab from './project-form/AdditionalInformationTab';

export default function ProjectFormTab({ projectToEdit, onSave, onCancel, onBackToDashboard, isSubmitting }) {
  const form = useProjectForm(projectToEdit);

  const handleSubmit = useCallback((e) => {
    const payload = form.handleSubmit(e);
    if (payload) onSave(payload);
  }, [form.handleSubmit, onSave]);

  const sectionTabs = [
    { id: 'basic', label: '1. Basic Information', icon: ClipboardList },
    { id: 'additional', label: '2. Additional Information', icon: BedDouble },
  ];

  return (
    <div id="project-form-container" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:p-8 shadow-xl animate-fade-in font-sans">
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
              <span>Back to Projects</span>
            </button>
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2 leading-none">
              <Home className="w-4.5 h-4.5 text-indigo-400" />
              {projectToEdit ? `Edit: ${projectToEdit.title}` : 'Register New Project'}
            </h2>
            <p className="text-[11px] text-slate-500 mt-1">Provide project description, coordinates, layouts, and features.</p>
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

      {form.validationError && (
        <div className="mb-6 p-4 bg-red-950/40 border border-red-800 text-red-300 rounded-xl text-xs flex gap-2 items-start">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
          <div>
            <span className="font-bold">Validation Issue:</span>
            <p>{form.validationError}</p>
          </div>
        </div>
      )}

      <div className="flex border-b border-slate-800 pb-3 gap-2 overflow-x-auto text-xs font-bold mb-6 scrollbar-none">
        {sectionTabs.map((tab) => {
          const Icon = tab.icon;
          const isSelected = form.activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => form.setActiveSection(tab.id)}
              className={`flex items-center gap-1.5 py-1.5 px-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                isSelected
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

      <form onSubmit={handleSubmit} className="space-y-6">
        {form.activeSection === 'basic' && <BasicInformationTab {...form} />}
        {form.activeSection === 'additional' && <AdditionalInformationTab {...form} />}

        <div className="flex items-center justify-between border-t border-slate-800 pt-5 mt-8">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 text-xs font-semibold rounded-lg border border-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold rounded-lg border border-slate-800 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-5 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                isSubmitting
                  ? 'bg-indigo-500/50 text-slate-950 cursor-not-allowed'
                  : 'bg-indigo-500 hover:bg-indigo-400 text-slate-950'
              }`}
            >
              {isSubmitting ? 'Saving...' : 'Save Listing'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
