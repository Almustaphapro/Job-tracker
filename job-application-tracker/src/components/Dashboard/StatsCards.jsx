import React from 'react';
import { 
  Briefcase, 
  Clock, 
  TrendingUp, 
  CheckCircle,
  XCircle 
} from 'lucide-react';

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Applications',
      value: stats.total,
      icon: Briefcase,
      color: 'bg-blue-500',
      textColor: 'text-blue-700',
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: Clock,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-700',
    },
    {
      title: 'Interviewing',
      value: stats.interviewing,
      icon: TrendingUp,
      color: 'bg-purple-500',
      textColor: 'text-purple-700',
    },
    {
      title: 'Offers',
      value: stats.offer,
      icon: CheckCircle,
      color: 'bg-green-500',
      textColor: 'text-green-700',
    },
    {
      title: 'Rejected',
      value: stats.rejected,
      icon: XCircle,
      color: 'bg-red-500',
      textColor: 'text-red-700',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, index) => (
        <div key={index} className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{card.title}</p>
              <p className="text-2xl font-bold mt-2">{card.value}</p>
            </div>
            <div className={`p-3 rounded-full ${card.color} bg-opacity-10`}>
              <card.icon className={card.textColor} size={24} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;