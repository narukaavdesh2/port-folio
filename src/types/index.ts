export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  sourceUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface Certificate {
  id: string;
  title: string;
  platform: string;
  certificateUrl: string;
  issueDate?: string;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  keyFeatures?: string[];
  techStack: string[];
  companyUrl?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Languages' | 'Web' | 'Libraries' | 'Tools' | 'Databases';
}