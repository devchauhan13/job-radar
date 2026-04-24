import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { UserProfile, UserPreferences } from './types';
import StepIndicator from './components/StepIndicator';
import UploadPage from './pages/UploadPage';
import ProfilePage from './pages/ProfilePage';
import PreferencesPage from './pages/PreferencesPage';
import DigestPage from './pages/DigestPage';
import { DEFAULT_PREFS, APP_ROUTES, STORAGE_KEYS } from './utils/constants';


export default function App() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = sessionStorage.getItem('jr_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    const saved = sessionStorage.getItem('jr_prefs');
    return saved ? JSON.parse(saved) : DEFAULT_PREFS;
  });

  const handleProfile = (p: UserProfile) => {
    setProfile(p);
    sessionStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(p));
    navigate('/profile');
  };

  const handleProfileConfirm = (p: UserProfile) => {
    setProfile(p);
    sessionStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(p));
    navigate('/preferences');
  };

  const handlePrefsConfirm = (prefs: UserPreferences) => {
    setPreferences(prefs);
    sessionStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(prefs));
    navigate('/digest');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-body">
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold font-display">JR</span>
            </div>
            <span className="font-display font-bold text-gray-900 text-base">Job Radar</span>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-5 py-8">
        <StepIndicator />

        <Routes>
          <Route path={APP_ROUTES.upload} element={<UploadPage onProfile={handleProfile} />} />

          <Route
            path={APP_ROUTES.profile}
            element={
              profile
                ? <ProfilePage profile={profile} onConfirm={handleProfileConfirm} onBack={() => navigate('/')} />
                : <Navigate to="/" replace />
            }
          />

          <Route
            path={APP_ROUTES.preferences}
            element={
              profile
                ? <PreferencesPage initialPrefs={preferences} onConfirm={handlePrefsConfirm} onBack={() => navigate('/profile')} />
                : <Navigate to="/" replace />
            }
          />

          <Route
            path={APP_ROUTES.digest}
            element={
              profile
                ? <DigestPage profile={profile} preferences={preferences} onBack={() => navigate('/preferences')} />
                : <Navigate to="/" replace />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}