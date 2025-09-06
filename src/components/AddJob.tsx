import React, { useState } from 'react';
import { useJobContext } from '@/contexts/JobContext';
import { ArrowLeft, Save, Building, MapPin, DollarSign, FileText } from 'lucide-react';

interface AddJobProps {
  onNavigate: (page: 'dashboard' | 'add-job' | 'job-details', jobId?: string) => void;
}

const companyLogos = [
  'https://d64gsuwffb70l.cloudfront.net/68b9f5d48c312a9df9a8efbc_1757017604171_78b8e68a.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b9f5d48c312a9df9a8efbc_1757017605917_2409914b.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b9f5d48c312a9df9a8efbc_1757017607679_1358d416.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b9f5d48c312a9df9a8efbc_1757017609428_72b5fe96.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b9f5d48c312a9df9a8efbc_1757017611211_9072ab1a.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b9f5d48c312a9df9a8efbc_1757017613038_2e64ea62.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b9f5d48c312a9df9a8efbc_1757017614819_9455e266.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b9f5d48c312a9df9a8efbc_1757017616550_60d9b7c4.webp'
];

const AddJob: React.FC<AddJobProps> = ({ onNavigate }) => {

const AddJob: React.FC = () => {
  const { addJob } = useJobContext();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    companyName: '',
    jobTitle: '',
    status: 'Applied' as const,
    applicationDate: new Date().toISOString().split('T')[0],
    notes: '',
    salary: '',
    location: '',
    companyLogo: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: Record<string, string> = {};
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.jobTitle.trim()) newErrors.jobTitle = 'Job title is required';
    if (!formData.applicationDate) newErrors.applicationDate = 'Application date is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const logoIndex = Math.floor(Math.random() * companyLogos.length);
    
    addJob({
      ...formData,
      companyLogo: companyLogos[logoIndex]
    });
    
    navigate('/');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Add New Job Application</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Building className="w-4 h-4 inline mr-2" />
                  Company Name *
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.companyName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter company name"
                />
                {errors.companyName && <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job Title *
                </label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.jobTitle ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter job title"
                />
                {errors.jobTitle && <p className="text-red-500 text-sm mt-1">{errors.jobTitle}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Applied">Applied</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Application Date *
                </label>
                <input
                  type="date"
                  name="applicationDate"
                  value={formData.applicationDate}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.applicationDate ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.applicationDate && <p className="text-red-500 text-sm mt-1">{errors.applicationDate}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., San Francisco, CA"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <DollarSign className="w-4 h-4 inline mr-2" />
                  Salary Range
                </label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., $80,000 - $100,000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FileText className="w-4 h-4 inline mr-2" />
                Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Add any notes about this application..."
              />
            </div>

            <div className="flex justify-end space-x-4 pt-6">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Application</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddJob;