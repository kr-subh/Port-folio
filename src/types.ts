export interface Project {
  id: string;
  title: string;
  shortTagline: string;
  badge: string;
  category: string;
  year: string;
  accentColor: string;
  description: string;
  features: string[];
  techStack: string[];
  architecture: string;
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface Skill {
  id: string;
  name: string;
  role: string;
  experience: string;
  description: string;
  keywords: string[];
  inkColor: string;
  iconName: string;
  letterpressDetails: string;
}

export interface OpenSourcePR {
  id: string;
  project: 'Budibase' | 'Silex';
  repo: string;
  prNumber: number;
  title: string;
  status: 'merged';
  mergedDate: string;
  description: string;
  impact: string;
  tags: string[];
  url: string;
}

export interface DeveloperBio {
  name: string;
  title: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  summary: string;
  philosophy: string;
  stats: { label: string; value: string }[];
}
