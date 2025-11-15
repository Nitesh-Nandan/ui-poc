export type JobType = 'full-time' | 'part-time' | 'contract' | 'internship';
export type JobStatus = 'active' | 'closed' | 'draft';

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  type: JobType;
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  requirements: string[];
  benefits?: string[];
  skills: string[];
  experience: {
    min: number;
    max: number;
  };
  status: JobStatus;
  postedBy: string; // Employer ID
  postedAt: string;
  applicationsCount: number;
}

