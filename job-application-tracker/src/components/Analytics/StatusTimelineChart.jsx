import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { format, subMonths, startOfMonth, endOfMonth, eachMonthOfInterval } from 'date-fns';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const StatusTimelineChart = ({ applications }) => {
  // If no applications, show empty state
  if (applications.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Monthly Application Progress</h3>
          <p className="text-sm text-gray-600">Track your applications over time</p>
        </div>
        <div className="h-72 flex items-center justify-center bg-gray-50 rounded-lg">
          <div className="text-center">
            <p className="text-gray-500 mb-2">No application data yet</p>
            <p className="text-sm text-gray-400">Add applications to see your progress</p>
          </div>
        </div>
      </div>
    );
  }

  // Get last 6 months
  const endDate = new Date();
  const startDate = subMonths(endDate, 5);
  const months = eachMonthOfInterval({ start: startDate, end: endDate });

  // Initialize data structure
  const monthlyData = months.map(month => ({
    month: format(month, 'MMM yyyy'),
    monthShort: format(month, 'MMM'),
    applied: 0,
    interviewing: 0,
    offer: 0,
    rejected: 0,
  }));

  // Process each application
  applications.forEach(app => {
    try {
      const appDate = new Date(app.appliedDate || app.createdAt);
      
      // Find which month this application belongs to
      const monthIndex = months.findIndex(month => {
        const monthStart = startOfMonth(month);
        const monthEnd = endOfMonth(month);
        return appDate >= monthStart && appDate <= monthEnd;
      });

      if (monthIndex !== -1 && app.status) {
        // Increment the correct status counter
        switch (app.status) {
          case 'applied':
            monthlyData[monthIndex].applied++;
            break;
          case 'interviewing':
            monthlyData[monthIndex].interviewing++;
            break;
          case 'offer':
            monthlyData[monthIndex].offer++;
            break;
          case 'rejected':
            monthlyData[monthIndex].rejected++;
            break;
        }
      }
    } catch (error) {
      console.error('Error processing application:', app, error);
    }
  });

  // Prepare chart data
  const data = {
    labels: monthlyData.map(d => d.monthShort),
    datasets: [
      {
        label: 'Applied',
        data: monthlyData.map(d => d.applied),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
      },
      {
        label: 'Interviewing',
        data: monthlyData.map(d => d.interviewing),
        backgroundColor: 'rgba(234, 179, 8, 0.8)',
        borderColor: 'rgb(234, 179, 8)',
        borderWidth: 1,
      },
      {
        label: 'Offer',
        data: monthlyData.map(d => d.offer),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1,
      },
      {
        label: 'Rejected',
        data: monthlyData.map(d => d.rejected),
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderColor: 'rgb(239, 68, 68)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
        },
        title: {
          display: true,
          text: 'Month',
        },
      },
      y: {
        stacked: true,
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          stepSize: 1,
        },
        title: {
          display: true,
          text: 'Number of Applications',
        },
      },
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        callbacks: {
          label: (context) => {
            const label = context.dataset.label || '';
            const value = context.raw;
            return `${label}: ${value} application${value !== 1 ? 's' : ''}`;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Monthly Application Progress</h3>
        <p className="text-sm text-gray-600">Track your applications over the last 6 months</p>
      </div>
      <div className="h-72">
        <Bar data={data} options={options} />
      </div>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded"></div>
          <span>Applied: {monthlyData.reduce((sum, month) => sum + month.applied, 0)}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span>Interviewing: {monthlyData.reduce((sum, month) => sum + month.interviewing, 0)}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span>Offer: {monthlyData.reduce((sum, month) => sum + month.offer, 0)}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span>Rejected: {monthlyData.reduce((sum, month) => sum + month.rejected, 0)}</span>
        </div>
      </div>
    </div>
  );
};

export default StatusTimelineChart;