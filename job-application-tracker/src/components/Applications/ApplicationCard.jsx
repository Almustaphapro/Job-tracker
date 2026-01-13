import React from 'react';
import { 
  Briefcase, 
  MapPin, 
  Calendar, 
  ExternalLink,
  Edit2,
  Trash2,
  Mail,
  DollarSign 
} from 'lucide-react';
import { useApplications } from '../../context/ApplicationContext';
import { format } from 'date-fns';

const statusColors = {
  applied: 'bg-blue-100 text-blue-800',
  interviewing: 'bg-yellow-100 text-yellow-800',
  offer: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
};

const statusLabels = {
  applied: 'Applied',
  interviewing: 'Interviewing',
  offer: 'Offer',
  rejected: 'Rejected',
};

const ApplicationCard = ({ application, onEdit }) => {
  const { deleteApplication } = useApplications();

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{application.position}</h3>
          <p className="text-gray-600 text-sm line-clamp-1">{application.company}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[application.status]} ml-2 flex-shrink-0`}>
          {statusLabels[application.status]}
        </span>
      </div>
      
      <div className="space-y-2.5 mb-4">
        {application.location && (
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <MapPin size={16} className="text-gray-400" />
            <span className="line-clamp-1">{application.location}</span>
          </div>
        )}
        
        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <Calendar size={16} className="text-gray-400" />
          <span>Applied: {format(new Date(application.appliedDate), 'MMM dd, yyyy')}</span>
        </div>
        
        {application.salary && (
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <DollarSign size={16} className="text-gray-400" />
            <span>{application.salary}</span>
          </div>
        )}
        
        {application.contactEmail && (
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <Mail size={16} className="text-gray-400" />
            <span className="truncate">{application.contactEmail}</span>
          </div>
        )}
      </div>
      
      {application.notes && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
          <p className="text-sm text-gray-700 line-clamp-2">{application.notes}</p>
        </div>
      )}
      
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div className="flex gap-1">
          <button
            onClick={() => onEdit(application)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this application?')) {
                deleteApplication(application.id);
              }
            }}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
        
        {application.companyWebsite && (
          <a
            href={application.companyWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            <ExternalLink size={16} />
            <span>Website</span>
          </a>
        )}
      </div>
    </div>
  );
};

export default ApplicationCard;