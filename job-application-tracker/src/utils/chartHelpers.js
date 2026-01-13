export const getStatusLabel = (status) => {
  const statusMap = {
    'applied': 'Applied',
    'interviewing': 'Interviewing',
    'offer': 'Offer',
    'rejected': 'Rejected'
  };
  return statusMap[status] || status;
};

export const getStatusColor = (status) => {
  const colorMap = {
    'applied': 'rgba(59, 130, 246, 0.8)',
    'interviewing': 'rgba(234, 179, 8, 0.8)',
    'offer': 'rgba(16, 185, 129, 0.8)',
    'rejected': 'rgba(239, 68, 68, 0.8)'
  };
  return colorMap[status] || 'rgba(156, 163, 175, 0.8)';
};