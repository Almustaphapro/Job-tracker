import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { format, subDays, eachDayOfInterval } from 'date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const ApplicationTrendChart = ({ applications }) => {
  // If no applications, show empty state
  if (applications.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Application Trends</h3>
          <p className="text-sm text-gray-600">Track your daily application activity</p>
        </div>
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <div className="text-center">
            <p className="text-gray-500 mb-2">No application data yet</p>
            <p className="text-sm text-gray-400">Add applications to see trends</p>
          </div>
        </div>
      </div>
    );
  }

  // Get last 30 days
  const endDate = new Date();
  const startDate = subDays(endDate, 29);
  const dateRange = eachDayOfInterval({ start: startDate, end: endDate });

  // Group applications by date
  const dailyCounts = {};
  dateRange.forEach(date => {
    const dateStr = format(date, 'MMM dd');
    dailyCounts[dateStr] = 0;
  });

  // Count applications per day
  applications.forEach(app => {
    try {
      const appDate = new Date(app.appliedDate || app.createdAt);
      const dateStr = format(appDate, 'MMM dd');
      
      // Check if this date is within our range
      if (appDate >= startDate && appDate <= endDate) {
        if (dailyCounts[dateStr] !== undefined) {
          dailyCounts[dateStr]++;
        }
      }
    } catch (error) {
      console.error('Error processing application date:', error);
    }
  });

  // Calculate 7-day moving average
  const dates = Object.keys(dailyCounts);
  const values = Object.values(dailyCounts);
  const movingAverage = [];
  
  for (let i = 0; i < values.length; i++) {
    if (i < 6) {
      movingAverage.push(null);
    } else {
      const last7Days = values.slice(i - 6, i + 1);
      const avg = last7Days.reduce((sum, val) => sum + val, 0) / 7;
      movingAverage.push(avg.toFixed(1));
    }
  }

  const data = {
    labels: dates,
    datasets: [
      {
        label: 'Daily Applications',
        data: values,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: '7-Day Average',
        data: movingAverage,
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 2,
        borderDash: [5, 5],
        fill: false,
        tension: 0.4,
        pointRadius: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        callbacks: {
          label: (context) => {
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            return `${label}: ${value}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        title: {
          display: true,
          text: 'Number of Applications',
        },
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
    },
  };

  // Calculate statistics
  const totalLast30Days = values.reduce((sum, val) => sum + val, 0);
  const maxPerDay = Math.max(...values);
  const avgPerDay = (totalLast30Days / 30).toFixed(1);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Application Trends (Last 30 Days)</h3>
        <p className="text-sm text-gray-600">Track your daily application activity</p>
      </div>
      <div className="h-64">
        <Line data={data} options={options} />
      </div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-gray-600">Total (30 days)</p>
          <p className="text-lg font-semibold text-gray-900">{totalLast30Days}</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-gray-600">Average per day</p>
          <p className="text-lg font-semibold text-gray-900">{avgPerDay}</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-gray-600">Most in one day</p>
          <p className="text-lg font-semibold text-gray-900">{maxPerDay}</p>
        </div>
      </div>
    </div>
  );
};

export default ApplicationTrendChart;