import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const JobTypeChart = ({ applications }) => {
  // If no applications, show empty state
  if (applications.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Type Distribution</h3>
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <div className="text-center">
            <p className="text-gray-500 mb-2">No job type data</p>
            <p className="text-sm text-gray-400">Add applications with job types</p>
          </div>
        </div>
      </div>
    );
  }

  // Count job types from actual applications
  const jobTypeCounts = {
    'full-time': 0,
    'part-time': 0,
    'contract': 0,
    'internship': 0,
    'remote': 0,
    'other': 0,
  };

  applications.forEach(app => {
    const jobType = app.jobType || 'other';
    if (jobTypeCounts[jobType] !== undefined) {
      jobTypeCounts[jobType]++;
    } else {
      jobTypeCounts.other++;
    }
  });

  // Filter out job types with zero applications
  const labels = [];
  const data = [];
  const backgroundColors = [
    'rgba(59, 130, 246, 0.8)',    // Blue
    'rgba(139, 92, 246, 0.8)',    // Purple
    'rgba(236, 72, 153, 0.8)',    // Pink
    'rgba(245, 158, 11, 0.8)',    // Amber
    'rgba(16, 185, 129, 0.8)',    // Green
    'rgba(107, 114, 128, 0.8)',   // Gray
  ];

  let colorIndex = 0;
  Object.entries(jobTypeCounts).forEach(([type, count]) => {
    if (count > 0) {
      // Format label nicely
      const label = type === 'full-time' ? 'Full Time' :
                   type === 'part-time' ? 'Part Time' :
                   type === 'remote' ? 'Remote' :
                   type.charAt(0).toUpperCase() + type.slice(1);
      
      labels.push(label);
      data.push(count);
      colorIndex++;
    }
  });

  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: backgroundColors.slice(0, labels.length),
        borderWidth: 1,
        borderColor: 'white',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.label || '';
            const value = context.raw;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
            return `${label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  // Calculate total
  const total = data.reduce((sum, val) => sum + val, 0);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Job Type Distribution</h3>
        <p className="text-sm text-gray-600">Breakdown of applications by job type</p>
      </div>
      <div className="h-64">
        <Pie data={chartData} options={options} />
      </div>
      <div className="mt-4">
        <p className="text-sm text-gray-600">
          Total applications by type: <span className="font-semibold">{total}</span>
        </p>
      </div>
    </div>
  );
};

export default JobTypeChart;