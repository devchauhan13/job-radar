import { UserProfile } from '../types';
import UploadZone from '../components/UploadZone';
import { useResumeUpload } from '../hooks/useResumeUpload';

const DEMO_PROFILE: UserProfile = {
  name: 'Dev Singh Chauhan',
  currentRole: 'Senior Frontend Engineer',
  yearsOfExperience: 4,
  primarySkills: ['React', 'TypeScript', 'Redux', 'JavaScript (ES6+)', 'Ruby on Rails', 'Node.js', 'REST APIs', 'Python'],
  secondarySkills: ['Angular', 'HTML5', 'CSS3', 'Tailwind CSS', 'LLM Integration', 'Speech Recognition', 'Selenium', 'Jest', 'CI/CD', 'Webpack', 'LaunchDarkly'],
  companies: ['UKG (Ultimate Kronos Group)', 'Ecom Express', 'The Data Monk'],
  targetRoles: ['Senior Frontend Engineer', 'Full-Stack Developer (React + Node)', 'SDE II — Frontend', 'Frontend Engineer at AI Startup'],
  education: 'B.Tech in Artificial Intelligence & Machine Learning — Galgotias University (CGPA: 8.02)',
  achievements: [
    'Research paper accepted in IEEE ICAC3N (Scopus Indexed)',
    'Solved 300+ DSA problems on LeetCode, GeeksforGeeks, HackerRank',
  ],
  summary: 'Senior Frontend Engineer with 4 years building scalable, high-performance applications using React and TypeScript. Expert in frontend architecture, component design, performance optimization, AI/LLM integrations, and full-stack development.',
};

interface Props {
  onProfile: (profile: UserProfile) => void;
}

export default function UploadPage({ onProfile }: Props) {
  const { isUploading, error, upload } = useResumeUpload();

  const handleFile = async (file: File) => {
    const profile = await upload(file);
    if (profile) onProfile(profile);
  };

  const handleDemo = () => {
    setTimeout(() => onProfile(DEMO_PROFILE), 600);
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="font-display font-bold text-2xl text-gray-900">Upload your resume</h2>
        <p className="text-sm text-gray-500 mt-1">
          Claude AI will extract your skills, experience, and target roles automatically.
        </p>
      </div>

      <UploadZone onFile={handleFile} isLoading={isUploading} error={error} />

      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400">or</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <button
        onClick={handleDemo}
        className="w-full border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium py-3 rounded-xl transition-colors"
      >
        Try with a demo resume (Dev Singh Chauhan)
      </button>

      <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4">
        <p className="text-xs font-semibold text-blue-700 mb-1">What happens next?</p>
        <ul className="text-xs text-blue-600 space-y-1">
          <li>→ Claude parses your resume text and extracts a structured profile</li>
          <li>→ You review and confirm skills + target roles</li>
          <li>→ Set work type and location preferences</li>
          <li>→ Get a scored job digest + your personal automation prompt</li>
        </ul>
      </div>
    </div>
  );
}
