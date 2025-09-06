import { JobApplication } from '@/contexts/JobContext';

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

export const sampleJobs: JobApplication[] = [
  {
    id: '1',
    companyName: 'TechCorp Solutions',
    jobTitle: 'Senior Frontend Developer',
    status: 'Interviewing',
    applicationDate: '2024-01-15',
    notes: 'Great company culture, looking for React expertise. Second round interview scheduled for next week.',
    salary: '$90,000 - $120,000',
    location: 'San Francisco, CA',
    companyLogo: companyLogos[0]
  },
  {
    id: '2',
    companyName: 'DataFlow Analytics',
    jobTitle: 'Full Stack Engineer',
    status: 'Applied',
    applicationDate: '2024-01-20',
    notes: 'Applied through LinkedIn. Company specializes in data visualization tools.',
    salary: '$85,000 - $110,000',
    location: 'Remote',
    companyLogo: companyLogos[1]
  },
  {
    id: '3',
    companyName: 'CloudNine Systems',
    jobTitle: 'React Developer',
    status: 'Offer',
    applicationDate: '2024-01-10',
    notes: 'Received offer! Great benefits package and flexible work arrangements.',
    salary: '$95,000 - $125,000',
    location: 'Austin, TX',
    companyLogo: companyLogos[2]
  },
  {
    id: '4',
    companyName: 'InnovateLabs',
    jobTitle: 'Software Engineer',
    status: 'Rejected',
    applicationDate: '2024-01-05',
    notes: 'Unfortunately not selected. Feedback was positive but they went with someone with more backend experience.',
    salary: '$80,000 - $100,000',
    location: 'Seattle, WA',
    companyLogo: companyLogos[3]
  },
  {
    id: '5',
    companyName: 'StartupXYZ',
    jobTitle: 'Frontend Lead',
    status: 'Applied',
    applicationDate: '2024-01-22',
    notes: 'Early stage startup with interesting product. Equity compensation included.',
    salary: '$70,000 - $90,000 + equity',
    location: 'New York, NY',
    companyLogo: companyLogos[4]
  },
  {
    id: '6',
    companyName: 'Enterprise Solutions Inc',
    jobTitle: 'UI/UX Developer',
    status: 'Interviewing',
    applicationDate: '2024-01-18',
    notes: 'Focus on enterprise applications. Technical interview went well.',
    salary: '$85,000 - $105,000',
    location: 'Chicago, IL',
    companyLogo: companyLogos[5]
  },
  {
    id: '7',
    companyName: 'WebTech Innovations',
    jobTitle: 'JavaScript Developer',
    status: 'Applied',
    applicationDate: '2024-01-25',
    notes: 'Company building next-gen web applications. Strong focus on performance.',
    salary: '$75,000 - $95,000',
    location: 'Denver, CO',
    companyLogo: companyLogos[6]
  },
  {
    id: '8',
    companyName: 'Digital Dynamics',
    jobTitle: 'Senior React Developer',
    status: 'Applied',
    applicationDate: '2024-01-28',
    notes: 'Large team, established company. Good work-life balance mentioned in job posting.',
    salary: '$100,000 - $130,000',
    location: 'Boston, MA',
    companyLogo: companyLogos[7]
  }
];

export const initializeSampleData = () => {
  const existingData = localStorage.getItem('jobApplications');
  if (!existingData || JSON.parse(existingData).length === 0) {
    localStorage.setItem('jobApplications', JSON.stringify(sampleJobs));
  }
};