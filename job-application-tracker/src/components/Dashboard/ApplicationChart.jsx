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

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ApplicationChart = ({ applications }) => {
  // Count real applications
  const statusCounts = {
    applied: applications.filter(app => app.status === 'applied').length,
    interviewing: applications.filter(app => app.status === 'interviewing').length,
    offer: applications.filter(app => app.status === 'offer').length,
    rejected: applications.filter(app => app.status === 'rejected').length,
  };

  const data = {
    labels: ['Applied', 'Interviewing', 'Offer', 'Rejected'],
    datasets: [
      {
        label: 'Applications',
        data: [
          statusCounts.applied,
          statusCounts.interviewing,
          statusCounts.offer,
          statusCounts.rejected,
        ],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',    // Blue
          'rgba(234, 179, 8, 0.8)',     // Yellow
          'rgba(16, 185, 129, 0.8)',    // Green
          'rgba(239, 68, 68, 0.8)',     // Red
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(234, 179, 8)',
          'rgb(16, 185, 129)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const total = applications.length;
            const value = context.raw;
            const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
            return `${context.dataset.label}: ${value} (${percentage}%)`;
          }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 h-full">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Application Status Distribution</h3>
        <p className="text-sm text-gray-600">Real-time breakdown of your applications</p>
      </div>
      <div className="h-64">
        {applications.length > 0 ? (
          <Bar data={data} options={options} />
        ) : (
          <div className="h-full flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Add applications to see chart data</p>
          </div>
        )}
      </div>
      {applications.length > 0 && (
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">{statusCounts.applied}</div>
            <div className="text-gray-600 text-xs">Applied</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-yellow-600">{statusCounts.interviewing}</div>
            <div className="text-gray-600 text-xs">Interviewing</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">{statusCounts.offer}</div>
            <div className="text-gray-600 text-xs">Offer</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-red-600">{statusCounts.rejected}</div>
            <div className="text-gray-600 text-xs">Rejected</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationChart;