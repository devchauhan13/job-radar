import { AppStep } from '../types';
import { useLocation } from 'react-router-dom';

const STEPS: { key: AppStep; label: string }[] = [
  { key: 'upload', label: 'Resume' },
  { key: 'profile', label: 'Profile' },
  { key: 'preferences', label: 'Preferences' },
  { key: 'digest', label: 'Digest' },
];

const PATH_ORDER = ['/', '/profile', '/preferences', '/digest'];

export default function StepIndicator() {
  const { pathname } = useLocation();
  const currentIdx = PATH_ORDER.indexOf(pathname);

  return (
    <div className="flex items-center gap-0 mb-8">
      {STEPS.map((step, idx) => {
        const isDone = idx < currentIdx;
        const isActive = idx === currentIdx;

        return (
          <div key={step.key} className="flex items-center flex-1 last:flex-none">
            <div className="flex items-center gap-2">
              <div
                className={`
                  w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-[1.5px] transition-all
                  ${isDone ? 'bg-emerald-50 border-emerald-600 text-emerald-700' : ''}
                  ${isActive ? 'bg-accent-soft border-accent text-accent' : ''}
                  ${!isDone && !isActive ? 'bg-transparent border-gray-300 text-gray-400' : ''}
                `}
              >
                {isDone ? '✓' : idx + 1}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block ${
                  isActive ? 'text-accent' : isDone ? 'text-emerald-600' : 'text-gray-400'
                }`}
              >
                {step.label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div
                className={`flex-1 h-px mx-3 ${idx < currentIdx ? 'bg-emerald-300' : 'bg-gray-200'}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
