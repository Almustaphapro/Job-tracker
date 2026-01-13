import React, { createContext, useState, useContext, useCallback } from 'react';

const ApplicationContext = createContext();

export const useApplications = () => useContext(ApplicationContext);

export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('job-applications');
    return saved ? JSON.parse(saved) : [];
  });

  const [filters, setFilters] = useState({
    status: 'all',
    dateRange: 'all',
    search: '',
  });

  const saveToLocalStorage = useCallback((apps) => {
    localStorage.setItem('job-applications', JSON.stringify(apps));
  }, []);

  const addApplication = useCallback((application) => {
    const newApp = {
      ...application,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    setApplications(prev => {
      const updated = [newApp, ...prev];
      saveToLocalStorage(updated);
      return updated;
    });
    
    return newApp;
  }, [saveToLocalStorage]);

  const updateApplication = useCallback((id, updates) => {
    setApplications(prev => {
      const updated = prev.map(app => 
        app.id === id 
          ? { ...app, ...updates, updatedAt: new Date().toISOString() }
          : app
      );
      saveToLocalStorage(updated);
      return updated;
    });
  }, [saveToLocalStorage]);

  const deleteApplication = useCallback((id) => {
    setApplications(prev => {
      const updated = prev.filter(app => app.id !== id);
      saveToLocalStorage(updated);
      return updated;
    });
  }, [saveToLocalStorage]);

  const getStats = useCallback(() => {
    const total = applications.length;
    const pending = applications.filter(app => app.status === 'applied').length;
    const interviewing = applications.filter(app => app.status === 'interviewing').length;
    const offer = applications.filter(app => app.status === 'offer').length;
    const rejected = applications.filter(app => app.status === 'rejected').length;
    
    return { total, pending, interviewing, offer, rejected };
  }, [applications]);

  const filterApplications = useCallback(() => {
    return applications.filter(app => {
      if (filters.status !== 'all' && app.status !== filters.status) return false;
      if (filters.search && !app.company.toLowerCase().includes(filters.search.toLowerCase()) && 
          !app.position.toLowerCase().includes(filters.search.toLowerCase())) return false;
      
      // Date range filtering logic here
      return true;
    });
  }, [applications, filters]);

  const value = {
    applications: filterApplications(),
    allApplications: applications,
    filters,
    setFilters,
    addApplication,
    updateApplication,
    deleteApplication,
    getStats,
  };

  return (
    <ApplicationContext.Provider value={value}>
      {children}
    </ApplicationContext.Provider>
  );
};
