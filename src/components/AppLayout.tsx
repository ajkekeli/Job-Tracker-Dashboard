import React, { useState } from 'react';
import { JobProvider, useJobContext } from '@/contexts/JobContext';
import { Plus, Search, Briefcase, Clock, CheckCircle, XCircle, ArrowLeft, Save, Edit, Trash2 } from 'lucide-react';

const JobTracker: React.FC = () => {
  const { state, addJob, updateJob, deleteJob, exportJobs } = useJobContext();
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'add-job' | 'job-details'>('dashboard');
  const [selectedJobId, setSelectedJobId] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    companyName: '', jobTitle: '', status: 'Applied' as const, applicationDate: new Date().toISOString().split('T')[0], notes: '', salary: '', location: ''
  });

  const filteredJobs = state.jobs.filter(job => 
    job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: state.jobs.length,
    applied: state.jobs.filter(j => j.status === 'Applied').length,
    interviewing: state.jobs.filter(j => j.status === 'Interviewing').length,
    offers: state.jobs.filter(j => j.status === 'Offer').length
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyName || !formData.jobTitle) return;
    addJob({ ...formData, companyLogo: 'https://d64gsuwffb70l.cloudfront.net/68b9f5d48c312a9df9a8efbc_1757017604171_78b8e68a.webp' });
    setCurrentPage('dashboard');
    setFormData({ companyName: '', jobTitle: '', status: 'Applied', applicationDate: new Date().toISOString().split('T')[0], notes: '', salary: '', location: '' });
  };

  const selectedJob = state.jobs.find(j => j.id === selectedJobId);

  if (currentPage === 'add-job') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b p-4">
          <div className="flex items-center space-x-4">
            <button onClick={() => setCurrentPage('dashboard')} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold">Add Job Application</h1>
          </div>
        </div>
        <div className="max-w-4xl mx-auto p-8">
          <div className="bg-white rounded-lg shadow-sm border p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Company Name *" value={formData.companyName} onChange={(e) => setFormData({...formData, companyName: e.target.value})} className="w-full px-4 py-3 border rounded-lg" required />
                <input type="text" placeholder="Job Title *" value={formData.jobTitle} onChange={(e) => setFormData({...formData, jobTitle: e.target.value})} className="w-full px-4 py-3 border rounded-lg" required />
                <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value as any})} className="w-full px-4 py-3 border rounded-lg">
                  <option value="Applied">Applied</option><option value="Interviewing">Interviewing</option><option value="Offer">Offer</option><option value="Rejected">Rejected</option>
                </select>
                <input type="date" value={formData.applicationDate} onChange={(e) => setFormData({...formData, applicationDate: e.target.value})} className="w-full px-4 py-3 border rounded-lg" />
                <input type="text" placeholder="Location" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-3 border rounded-lg" />
                <input type="text" placeholder="Salary Range" value={formData.salary} onChange={(e) => setFormData({...formData, salary: e.target.value})} className="w-full px-4 py-3 border rounded-lg" />
              </div>
              <textarea placeholder="Notes" value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} rows={4} className="w-full px-4 py-3 border rounded-lg" />
              <div className="flex justify-end space-x-4">
                <button type="button" onClick={() => setCurrentPage('dashboard')} className="px-6 py-3 border rounded-lg">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-flex items-center space-x-2">
                  <Save className="w-4 h-4" /><span>Save</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (currentPage === 'job-details' && selectedJob) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button onClick={() => setCurrentPage('dashboard')} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-2xl font-bold">Job Details</h1>
            </div>
            <button onClick={() => { deleteJob(selectedJob.id); setCurrentPage('dashboard'); }} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 inline-flex items-center space-x-2">
              <Trash2 className="w-4 h-4" /><span>Delete</span>
            </button>
          </div>
        </div>
        <div className="max-w-4xl mx-auto p-8">
          <div className="bg-white rounded-lg shadow-sm border p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                {selectedJob.companyLogo && <img src={selectedJob.companyLogo} alt="Logo" className="w-16 h-16 rounded-lg" />}
                <div>
                  <h2 className="text-3xl font-bold">{selectedJob.jobTitle}</h2>
                  <p className="text-xl text-gray-600">{selectedJob.companyName}</p>
                </div>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${selectedJob.status === 'Applied' ? 'bg-blue-100 text-blue-800' : selectedJob.status === 'Interviewing' ? 'bg-yellow-100 text-yellow-800' : selectedJob.status === 'Offer' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {selectedJob.status}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div><p className="text-sm text-gray-500">Applied Date</p><p className="font-medium">{new Date(selectedJob.applicationDate).toLocaleDateString()}</p></div>
              {selectedJob.location && <div><p className="text-sm text-gray-500">Location</p><p className="font-medium">{selectedJob.location}</p></div>}
              {selectedJob.salary && <div><p className="text-sm text-gray-500">Salary</p><p className="font-medium">{selectedJob.salary}</p></div>}
            </div>
            {selectedJob.notes && <div><h3 className="text-lg font-semibold mb-3">Notes</h3><div className="bg-gray-50 p-4 rounded-lg"><p>{selectedJob.notes}</p></div></div>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Job Application Tracker</h1>
            <p className="text-xl text-blue-100 mb-8">Manage your job applications with ease</p>
            <button onClick={() => setCurrentPage('add-job')} className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 inline-flex items-center space-x-2">
              <Plus className="w-5 h-5" /><span>Add New Application</span>
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border"><div className="flex items-center"><Briefcase className="w-8 h-8 text-blue-600" /><div className="ml-4"><p className="text-sm text-gray-600">Total</p><p className="text-2xl font-bold">{stats.total}</p></div></div></div>
          <div className="bg-white p-6 rounded-lg shadow-sm border"><div className="flex items-center"><Clock className="w-8 h-8 text-yellow-600" /><div className="ml-4"><p className="text-sm text-gray-600">Interviewing</p><p className="text-2xl font-bold">{stats.interviewing}</p></div></div></div>
          <div className="bg-white p-6 rounded-lg shadow-sm border"><div className="flex items-center"><CheckCircle className="w-8 h-8 text-green-600" /><div className="ml-4"><p className="text-sm text-gray-600">Offers</p><p className="text-2xl font-bold">{stats.offers}</p></div></div></div>
          <div className="bg-white p-6 rounded-lg shadow-sm border"><button onClick={exportJobs} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 w-full">Export JSON</button></div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
          <div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input type="text" placeholder="Search jobs..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 border rounded-lg w-full" />
          </div>
        </div>
        {filteredJobs.length === 0 ? (
          <div className="text-center py-12"><Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" /><h3 className="text-lg font-medium mb-2">No applications found</h3><button onClick={() => setCurrentPage('add-job')} className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-flex items-center space-x-2"><Plus className="w-5 h-5" /><span>Add Job</span></button></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map(job => (
              <div key={job.id} onClick={() => { setSelectedJobId(job.id); setCurrentPage('job-details'); }} className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {job.companyLogo && <img src={job.companyLogo} alt="Logo" className="w-12 h-12 rounded-lg" />}
                    <div><h3 className="font-semibold">{job.jobTitle}</h3><p className="text-gray-600 text-sm">{job.companyName}</p></div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${job.status === 'Applied' ? 'bg-blue-100 text-blue-800' : job.status === 'Interviewing' ? 'bg-yellow-100 text-yellow-800' : job.status === 'Offer' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{job.status}</span>
                </div>
                <p className="text-gray-500 text-sm">Applied: {new Date(job.applicationDate).toLocaleDateString()}</p>
                {job.location && <p className="text-gray-500 text-sm">📍 {job.location}</p>}
                {job.salary && <p className="text-gray-500 text-sm">💰 {job.salary}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <JobProvider>
      <JobTracker />
    </JobProvider>
  );
};

export default AppLayout;