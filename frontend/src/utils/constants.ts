export const SOURCE_COLORS: Record<string, string> = {
  LinkedIn: 'bg-blue-50 text-blue-600',
  Naukri: 'bg-orange-50 text-orange-600',
  Wellfound: 'bg-purple-50 text-purple-700',
  Indeed: 'bg-indigo-50 text-indigo-600',
  Default: 'bg-gray-100 text-gray-500',
};

export const WORK_TYPE_COLORS: Record<string, string> = {
  Remote: 'bg-emerald-50 text-emerald-700',
  Hybrid: 'bg-amber-50 text-amber-700',
  'On-site': 'bg-rose-50 text-rose-600',
};

export const WORK_TYPES = [
  { value: 'Remote', label: 'Remote', sub: 'Work from anywhere', icon: '🌐' },
  { value: 'Hybrid', label: 'Hybrid', sub: 'Mix of office & home', icon: '🏢' },
  { value: 'On-site', label: 'Daily office', sub: 'Full on-site', icon: '🏙️' },
  { value: 'Any', label: 'Open to all', sub: 'No preference', icon: '✨' },
];

export const LOCATIONS = [
  { value: 'Remote', label: 'Remote (India)', sub: 'Pan India' },
  { value: 'Gurugram, India', label: 'Gurugram', sub: 'Haryana, NCR' },
  { value: 'Noida, India', label: 'Noida', sub: 'UP, NCR' },
  { value: 'Delhi NCR, India', label: 'Delhi NCR', sub: 'Delhi' },
  { value: 'Bengaluru, India', label: 'Bengaluru', sub: 'Karnataka' },
  { value: 'Mumbai, India', label: 'Mumbai', sub: 'Maharashtra' },
  { value: 'Hyderabad, India', label: 'Hyderabad', sub: 'Telangana' },
  { value: 'Pune, India', label: 'Pune', sub: 'Maharashtra' },
];

export const EXP_LEVELS = [
  { value: 'Junior (0-2 yrs)', label: 'Junior', sub: '0–2 years' },
  { value: 'Mid-level (3-5 yrs)', label: 'Mid-level', sub: '3–5 years' },
  { value: 'Senior (5-8 yrs)', label: 'Senior', sub: '5–8 years' },
  { value: 'Lead/Staff (8+ yrs)', label: 'Lead / Staff', sub: '8+ years' },
];

export const DEFAULT_PREFS = {
  workType: ['Remote'],
  locations: ['Remote', 'Gurugram, India', 'Noida, India', 'Delhi NCR, India'],
  expLevel: 'Mid-level (3-5 yrs)',
  minSalaryLPA: 25,
};

export const API_ROUTES = {
  resumeParse: '/api/resume/parse',
  digestGenerate: '/api/digest/generate',
  digestStream: '/api/digest/generate/stream',
  digestPrompt: '/api/digest/prompt'
} as const;


export const APP_ROUTES = {
  upload: '/',
  profile: '/profile',
  preferences: '/preferences',
  digest: '/digest',
} as const;

export const SALARY = {
  min: 5,
  max: 100,
  step: 5,
  default: 25,
} as const;

export const STORAGE_KEYS = {
  profile: 'jr_profile',
  prefs: 'jr_prefs',
} as const;