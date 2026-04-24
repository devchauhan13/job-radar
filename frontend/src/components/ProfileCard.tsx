import { UserProfile } from '../types';
import SkillTag from './SkillTag';

interface Props {
  profile: UserProfile;
  editableRoles?: boolean;
  onRolesChange?: (roles: string[]) => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function ProfileCard({ profile }: Props) {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-12 h-12 rounded-full bg-accent-soft border-[1.5px] border-blue-200 flex items-center justify-center font-display font-bold text-accent text-base flex-shrink-0">
            {getInitials(profile.name)}
          </div>
          <div>
            <h2 className="font-display font-bold text-gray-900 text-lg leading-tight">{profile.name}</h2>
            <p className="text-sm text-gray-500 mt-0.5">{profile.currentRole}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { num: profile.yearsOfExperience, label: 'years exp' },
            { num: profile.primarySkills.length + profile.secondarySkills.length, label: 'skills detected' },
            { num: profile.companies.length, label: 'companies' },
          ].map(({ num, label }) => (
            <div key={label} className="bg-gray-50 rounded-xl p-3">
              <div className="font-display font-bold text-2xl text-gray-900">{num}</div>
              <div className="text-xs text-gray-400 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Primary Skills</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {profile.primarySkills.map((s) => <SkillTag key={s} label={s} variant="primary" />)}
        </div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Also skilled in</p>
        <div className="flex flex-wrap gap-1.5">
          {profile.secondarySkills.map((s) => <SkillTag key={s} label={s} variant="secondary" />)}
        </div>
      </div>

      {/* Target Roles */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">AI-Inferred Target Roles</p>
        <div className="space-y-2">
          {profile.targetRoles.map((role, i) => (
            <div key={role} className="flex items-center gap-2 text-sm text-gray-700">
              <span className="w-5 h-5 rounded-full bg-accent-soft text-accent text-xs flex items-center justify-center font-bold flex-shrink-0">{i + 1}</span>
              {role}
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      {profile.education && (
        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Education</p>
          <p className="text-sm text-gray-700">{profile.education}</p>
        </div>
      )}
    </div>
  );
}
