import React from 'react';
import { TrendingUp, Clock, CheckCircle, XCircle, Target, Zap } from 'lucide-react';

const MetricsCards = ({ applications }) => {
  // Calculate metrics
  const totalApplications = applications.length;
  const pending = applications.filter(app => app.status === 'applied').length;
  const interviewing = applications.filter(app => app.status === 'interviewing').length;
  const offers = applications.filter(app => app.status === 'offer').length;
  const rejected = applications.filter(app => app.status === 'rejected').length;

  // Calculate rates
  const interviewRate = totalApplications > 0 
    ? Math.round((interviewing / totalApplications) * 100) 
    : 0;
  
  const offerRate = totalApplications > 0 
    ? Math.round((offers / totalApplications) * 100) 
    : 0;
  
  const rejectionRate = totalApplications > 0 
    ? Math.round((rejected / totalApplications) * 100) 
    : 0;

  // Average applications per week (last 30 days)
  const lastMonthApps = applications.filter(app => {
    const appDate = new Date(app.appliedDate || app.createdAt);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return appDate >= thirtyDaysAgo;
  }).length;
  
  const avgPerWeek = Math.round((lastMonthApps / 4) * 10) / 10;

  const metrics = [
    {
      title: 'Total Applications',
      value: totalApplications,
      change: '+12%',
      icon: Target,
      color: 'bg-blue-500',
      trend: 'up',
    },
    {
      title: 'Interview Rate',
      value: `${interviewRate}%`,
      change: '+5%',
      icon: TrendingUp,
      color: 'bg-purple-500',
      trend: 'up',
    },
    {
      title: 'Offer Rate',
      value: `${offerRate}%`,
      change: '+3%',
      icon: CheckCircle,
      color: 'bg-green-500',
      trend: 'up',
    },
    {
      title: 'Avg/Week',
      value: avgPerWeek,
      change: '+2',
      icon: Zap,
      color: 'bg-yellow-500',
      trend: 'up',
    },
    {
      title: 'Pending',
      value: pending,
      icon: Clock,
      color: 'bg-orange-500',
      trend: 'neutral',
    },
    {
      title: 'Rejection Rate',
      value: `${rejectionRate}%`,
      change: '-2%',
      icon: XCircle,
      color: 'bg-red-500',
      trend: 'down',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {metrics.map((metric, index) => (
        <div key={index} className="card">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 ${metric.color} bg-opacity-10 rounded-lg`}>
              <metric.icon className={`${metric.color.replace('bg-', 'text-')}`} size={20} />
            </div>
            {metric.change && (
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                metric.trend === 'up' 
                  ? 'bg-green-100 text-green-800'
                  : metric.trend === 'down'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {metric.change}
              </span>
            )}
          </div>
          <div>
            <p className="text-sm text-gray-600">{metric.title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsCards;