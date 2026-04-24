export interface UserProfile {
  name: string;
  currentRole: string;
  yearsOfExperience: number;
  primarySkills: string[];
  secondarySkills: string[];
  companies: string[];
  targetRoles: string[];
  education: string;
  achievements: string[];
  summary: string;
}

export interface UserPreferences {
  workType: string[];
  locations: string[];
  expLevel: string;
  minSalaryLPA: number;
}

export interface JobMatch {
  title: string;
  company: string;
  location: string;
  workType: string;
  salary: string;
  source: string;
  postedAgo: string;
  matchScore: number;
  isBestMatch: boolean;
  whyItMatches: string;
  applyLink: string;
}

export interface ParseResumeResponse {
  success: boolean;
  profile: UserProfile;
  rawTextLength: number;
}

export interface GenerateDigestResponse {
  success: boolean;
  jobs: JobMatch[];
  generatedAt: string;
}
