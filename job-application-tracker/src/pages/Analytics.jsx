import React from 'react';
import { useApplications } from '../context/ApplicationContext';
import { BarChart3, TrendingUp, PieChart, Calendar, CheckCircle, Target, Zap } from 'lucide-react';

// Import chart components
import MetricsCards from '../components/Analytics/MetricsCards';
import ApplicationTrendChart from '../components/Analytics/ApplicationTrendChart';
import JobTypeChart from '../components/Analytics/JobTypeChart';
import StatusTimelineChart from '../components/Analytics/StatusTimelineChart';

const Analytics = () => {
  const { applications } = useApplications();

  // Calculate statistics
  const totalApplications = applications.length;
  const pending = applications.filter(app => app.status === 'applied').length;
  const interviewing = applications.filter(app => app.status === 'interviewing').length;
  const offers = applications.filter(app => app.status === 'offer').length;
  const rejected = applications.filter(app => app.status === 'rejected').length;
  
  const successRate = totalApplications > 0 
    ? Math.round((offers / totalApplications) * 100) 
    : 0;
  
  const interviewRate = totalApplications > 0 
    ? Math.round((interviewing / totalApplications) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-blue-100 rounded-lg">
            <BarChart3 className="text-blue-600" size={24} />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
        </div>
        <p className="text-gray-600">
          Track your job search performance with detailed insights
        </p>
      </div>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Total Applications</p>
              <p className="text-3xl font-bold mt-2">{totalApplications}</p>
            </div>
            <TrendingUp size={32} className="opacity-80" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Success Rate</p>
              <p className="text-3xl font-bold mt-2">{successRate}%</p>
            </div>
            <PieChart size={32} className="opacity-80" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Interview Rate</p>
              <p className="text-3xl font-bold mt-2">{interviewRate}%</p>
            </div>
            <Calendar size={32} className="opacity-80" />
          </div>
        </div>
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Target className="text-blue-600" size={18} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Applied</p>
              <p className="text-2xl font-bold text-gray-900">{pending}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <BarChart3 className="text-yellow-600" size={18} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Interviewing</p>
              <p className="text-2xl font-bold text-gray-900">{interviewing}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="text-green-600" size={18} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Offers</p>
              <p className="text-2xl font-bold text-gray-900">{offers}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <Zap className="text-red-600" size={18} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Rejected</p>
              <p className="text-2xl font-bold text-gray-900">{rejected}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ApplicationTrendChart applications={applications} />
        <JobTypeChart applications={applications} />
      </div>
      
      <StatusTimelineChart applications={applications} />

      {/* Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Applications This Month</span>
              <span className="font-bold text-blue-600">
                {applications.filter(app => {
                  const appDate = new Date(app.appliedDate || app.createdAt);
                  const now = new Date();
                  const oneMonthAgo = new Date(now.setMonth(now.getMonth() - 1));
                  return appDate > oneMonthAgo;
                }).length}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Response Rate</span>
              <span className="font-bold text-green-600">
                {totalApplications > 0 
                  ? Math.round(((interviewing + offers) / totalApplications) * 100) 
                  : 0}%
              </span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Insights</h3>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
              <p className="text-sm text-blue-800">
                {totalApplications === 0 
                  ? "Start by adding your first job application to track your progress."
                  : totalApplications < 5
                  ? "Great start! Aim for 10-15 applications for better results."
                  : successRate > 20
                  ? "Excellent success rate! Keep up the good work."
                  : "Consider tailoring your resume and cover letter for each application."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;