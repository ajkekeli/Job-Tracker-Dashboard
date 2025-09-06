import React from 'react';
import { JobApplication } from '@/contexts/JobContext';
import { Calendar, MapPin, DollarSign } from 'lucide-react';

interface JobCardProps {
  job: JobApplication;
  onClick: () => void;
}

const statusColors = {
  Applied: 'bg-blue-100 text-blue-800 border-blue-200',
  Interviewing: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  Offer: 'bg-green-100 text-green-800 border-green-200',
  Rejected: 'bg-red-100 text-red-800 border-red-200'
};

const JobCard: React.FC<JobCardProps> = ({ job, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 cursor-pointer hover:border-blue-300 group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {job.companyLogo && (
            <img 
              src={job.companyLogo} 
              alt={`${job.companyName} logo`}
              className="w-12 h-12 rounded-lg object-cover"
            />
          )}
          <div>
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              {job.jobTitle}
            </h3>
            <p className="text-gray-600 text-sm">{job.companyName}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[job.status]}`}>
          {job.status}
        </span>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center text-gray-500 text-sm">
          <Calendar className="w-4 h-4 mr-2" />
          Applied: {new Date(job.applicationDate).toLocaleDateString()}
        </div>
        
        {job.location && (
          <div className="flex items-center text-gray-500 text-sm">
            <MapPin className="w-4 h-4 mr-2" />
            {job.location}
          </div>
        )}
        
        {job.salary && (
          <div className="flex items-center text-gray-500 text-sm">
            <DollarSign className="w-4 h-4 mr-2" />
            {job.salary}
          </div>
        )}
      </div>
      
      {job.notes && (
        <p className="text-gray-600 text-sm mt-3 line-clamp-2">
          {job.notes}
        </p>
      )}
    </div>
  );
};

export default JobCard;