import { useState } from 'react';
import { UserPreferences } from '../types';
import PreferenceGrid from '../components/PreferenceGrid';
import { EXP_LEVELS, LOCATIONS, WORK_TYPES, SALARY } from '../utils/constants';

interface Props {
  initialPrefs: UserPreferences;
  onConfirm: (prefs: UserPreferences) => void;
  onBack: () => void;
}

export default function PreferencesPage({ initialPrefs, onConfirm, onBack }: Props) {
  const [prefs, setPrefs] = useState<UserPreferences>(initialPrefs);

  const update = <K extends keyof UserPreferences>(key: K, val: UserPreferences[K]) =>
    setPrefs((p) => ({ ...p, [key]: val }));

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="font-display font-bold text-2xl text-gray-900">Set your preferences</h2>
        <p className="text-sm text-gray-500 mt-1">
          Tell us where and how you want to work. We'll filter matches accordingly.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-1">
        <PreferenceGrid
          title="Work type (select multiple)"
          options={WORK_TYPES}
          selected={prefs.workType}
          multi
          onChange={(v) => update('workType', v as string[])}
        />

        <PreferenceGrid
          title="Preferred locations (select multiple)"
          options={LOCATIONS}
          selected={prefs.locations}
          multi
          onChange={(v) => update('locations', v as string[])}
        />

        <PreferenceGrid
          title="Experience level"
          options={EXP_LEVELS}
          selected={prefs.expLevel}
          onChange={(v) => update('expLevel', v as string)}
        />

        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Minimum salary (LPA)
          </p>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={SALARY.min}
              max={SALARY.max}
              step={SALARY.step}
              value={SALARY.default}
              onChange={(e) => update('minSalaryLPA', Number(e.target.value))}
              className="flex-1 accent-accent"
            />
            <div className="bg-accent-soft border border-blue-200 rounded-xl px-4 py-2 text-center min-w-[80px]">
              <span className="font-display font-bold text-accent text-lg">{prefs.minSalaryLPA}</span>
              <span className="text-xs text-gray-400 block">LPA</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={onBack}
          className="border border-gray-200 text-gray-600 px-5 py-3 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={() => onConfirm(prefs)}
          className="flex-1 bg-accent text-white px-5 py-3 rounded-xl text-sm font-medium hover:bg-accent-dark transition-colors font-display"
        >
          Generate my job digest →
        </button>
      </div>
    </div>
  );
}
