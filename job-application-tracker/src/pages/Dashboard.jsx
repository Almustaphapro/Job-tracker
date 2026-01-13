import React from 'react';
import { useApplications } from '../context/ApplicationContext';
import StatsCards from '../components/Dashboard/StatsCards';
import ApplicationChart from '../components/Dashboard/ApplicationChart';
import RecentActivity from '../components/Dashboard/RecentActivity';
import { BarChart3, TrendingUp, Target } from 'lucide-react';

const Dashboard = () => {
  const { getStats, applications } = useApplications();
  const stats = getStats();

  // Calculate weekly progress
  const thisWeekApps = applications.filter(app => {
    const appDate = new Date(app.appliedDate || app.createdAt);
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    return appDate >= oneWeekAgo;
  }).length;

  const lastWeekApps = applications.filter(app => {
    const appDate = new Date(app.appliedDate || app.createdAt);
    const twoWeeksAgo = new Date();
    twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    return appDate >= twoWeeksAgo && appDate < oneWeekAgo;
  }).length;

  const weeklyChange = lastWeekApps > 0 
    ? Math.round(((thisWeekApps - lastWeekApps) / lastWeekApps) * 100) 
    : thisWeekApps > 0 ? 100 : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1 md:mt-2">Track your job search progress</p>
      </div>
      
      {/* Weekly Progress */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BarChart3 className="text-blue-600" size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Weekly Applications</h3>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-900">{thisWeekApps}</p>
              <p className="text-sm text-gray-600 mt-1">This week</p>
            </div>
            <div className={`text-right ${weeklyChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              <p className="text-lg font-bold">{weeklyChange >= 0 ? '+' : ''}{weeklyChange}%</p>
              <p className="text-sm">vs last week</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="text-green-600" size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Success Rate</h3>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-900">
                {applications.length > 0 
                  ? Math.round((stats.offer / applications.length) * 100) 
                  : 0}%
              </p>
              <p className="text-sm text-gray-600 mt-1">Offer conversion</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Target className="text-purple-600" size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Active Pipeline</h3>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-900">
                {applications.filter(app => 
                  ['applied', 'interviewing'].includes(app.status)
                ).length}
              </p>
              <p className="text-sm text-gray-600 mt-1">In progress</p>
            </div>
          </div>
        </div>
      </div>
      
      <StatsCards stats={stats} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ApplicationChart applications={applications} />
        <RecentActivity applications={applications} />
      </div>
    </div>
  );
};

export default Dashboard;