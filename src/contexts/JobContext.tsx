import React, { createContext, useContext, useReducer, useEffect } from 'react';

export interface JobApplication {
  id: string;
  companyName: string;
  jobTitle: string;
  status: 'Applied' | 'Interviewing' | 'Offer' | 'Rejected';
  applicationDate: string;
  notes: string;
  salary?: string;
  location?: string;
  companyLogo?: string;
}

interface JobState {
  jobs: JobApplication[];
}

type JobAction =
  | { type: 'ADD_JOB'; payload: JobApplication }
  | { type: 'UPDATE_JOB'; payload: JobApplication }
  | { type: 'DELETE_JOB'; payload: string }
  | { type: 'LOAD_JOBS'; payload: JobApplication[] }
  | { type: 'IMPORT_JOBS'; payload: JobApplication[] };

const JobContext = createContext<{
  state: JobState;
  dispatch: React.Dispatch<JobAction>;
  addJob: (job: Omit<JobApplication, 'id'>) => void;
  updateJob: (job: JobApplication) => void;
  deleteJob: (id: string) => void;
  exportJobs: () => void;
  importJobs: (file: File) => Promise<void>;
} | null>(null);

const jobReducer = (state: JobState, action: JobAction): JobState => {
  switch (action.type) {
    case 'ADD_JOB':
      return { ...state, jobs: [...state.jobs, action.payload] };
    case 'UPDATE_JOB':
      return {
        ...state,
        jobs: state.jobs.map(job => 
          job.id === action.payload.id ? action.payload : job
        )
      };
    case 'DELETE_JOB':
      return {
        ...state,
        jobs: state.jobs.filter(job => job.id !== action.payload)
      };
    case 'LOAD_JOBS':
    case 'IMPORT_JOBS':
      return { ...state, jobs: action.payload };
    default:
      return state;
  }
};

export const JobProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(jobReducer, { jobs: [] });

  useEffect(() => {
    const savedJobs = localStorage.getItem('jobApplications');
    if (savedJobs) {
      dispatch({ type: 'LOAD_JOBS', payload: JSON.parse(savedJobs) });
    } else {
      // Initialize with sample data if no saved data exists
      import('@/data/sampleJobs').then(({ sampleJobs }) => {
        dispatch({ type: 'LOAD_JOBS', payload: sampleJobs });
        localStorage.setItem('jobApplications', JSON.stringify(sampleJobs));
      });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('jobApplications', JSON.stringify(state.jobs));
  }, [state.jobs]);

  const addJob = (job: Omit<JobApplication, 'id'>) => {
    const newJob: JobApplication = {
      ...job,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
    };
    dispatch({ type: 'ADD_JOB', payload: newJob });
  };

  const updateJob = (job: JobApplication) => {
    dispatch({ type: 'UPDATE_JOB', payload: job });
  };

  const deleteJob = (id: string) => {
    dispatch({ type: 'DELETE_JOB', payload: id });
  };

  const exportJobs = () => {
    const dataStr = JSON.stringify(state.jobs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `job-applications-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importJobs = async (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const jobs = JSON.parse(e.target?.result as string);
          dispatch({ type: 'IMPORT_JOBS', payload: jobs });
          resolve();
        } catch (error) {
          reject(new Error('Invalid JSON file'));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  };

  return (
    <JobContext.Provider value={{
      state,
      dispatch,
      addJob,
      updateJob,
      deleteJob,
      exportJobs,
      importJobs
    }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobContext = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobContext must be used within JobProvider');
  }
  return context;
};