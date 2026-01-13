import React, { useState } from 'react';
import { useApplications } from '../context/ApplicationContext';
import ApplicationList from '../components/Applications/ApplicationList';
import Filters from '../components/Applications/Filters';
import ApplicationForm from '../components/Applications/ApplicationForm';
import { Plus } from 'lucide-react';

const Applications = () => {
  const { applications } = useApplications();
  const [showForm, setShowForm] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);

  const handleEdit = (app) => {
    setEditingApplication(app);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingApplication(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Applications</h1>
          <p className="text-gray-600 mt-1 md:mt-2">
            <span className="font-medium">{applications.length}</span> total application{applications.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => {
            setEditingApplication(null);
            setShowForm(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors font-medium w-full md:w-auto"
        >
          <Plus size={20} />
          Add Application
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
        <Filters />
        <div className="mt-6">
          <ApplicationList onEdit={handleEdit} />
        </div>
      </div>
      
      {showForm && (
        <ApplicationForm
          application={editingApplication}
          onClose={handleCloseForm}
          onSuccess={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default Applications;