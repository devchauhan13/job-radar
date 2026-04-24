import { useState } from 'react';
import { UserProfile } from '../types';
import ProfileCard from '../components/ProfileCard';

interface Props {
  profile: UserProfile;
  onConfirm: (profile: UserProfile) => void;
  onBack: () => void;
}

export default function ProfilePage({ profile, onConfirm, onBack }: Props) {
  const [editedRoles, setEditedRoles] = useState(profile.targetRoles.join(', '));

  const handleConfirm = () => {
    const roles = editedRoles
      .split(',')
      .map((r) => r.trim())
      .filter(Boolean);
    onConfirm({ ...profile, targetRoles: roles });
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="font-display font-bold text-2xl text-gray-900">Your extracted profile</h2>
        <p className="text-sm text-gray-500 mt-1">
          Claude parsed your resume. Review and edit before we find your matches.
        </p>
      </div>

      <ProfileCard profile={profile} />

      {/* Editable roles */}
      <div className="mt-5 bg-white border border-gray-200 rounded-2xl p-5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
          Edit target roles (comma-separated)
        </p>
        <textarea
          value={editedRoles}
          onChange={(e) => setEditedRoles(e.target.value)}
          rows={2}
          className="w-full text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 resize-none focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 font-body"
          placeholder="Frontend Developer, Senior Software Engineer, Full-stack Developer"
        />
      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={onBack}
          className="border border-gray-200 text-gray-600 px-5 py-3 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={handleConfirm}
          className="flex-1 bg-accent text-white px-5 py-3 rounded-xl text-sm font-medium hover:bg-accent-dark transition-colors"
        >
          Looks good — Set preferences →
        </button>
      </div>
    </div>
  );
}
