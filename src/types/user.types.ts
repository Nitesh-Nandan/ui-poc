export type UserRole = 'candidate' | 'employer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  location?: string;
  createdAt: string;
}

export interface Candidate extends User {
  role: 'candidate';
  skills: string[];
  experience: number; // years
  resume?: string;
  bio?: string;
  education?: string;
}

export interface Employer extends User {
  role: 'employer';
  companyName: string;
  companySize?: string;
  industry?: string;
  website?: string;
}

