import { useEffect, useState } from 'react';
import { UserProfile, UserPreferences, JobMatch } from '../types';
import JobCard from '../components/JobCard';
import { useJobDigest } from '../hooks/useJobDigest';

interface Props {
  profile: UserProfile;
  preferences: UserPreferences;
  onBack: () => void;
}

function StreamingView({ text, isLoading }: { text: string; isLoading: boolean }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        {isLoading && <div className="w-4 h-4 border-2 border-gray-200 border-t-accent rounded-full animate-spin flex-shrink-0" />}
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
          {isLoading ? 'Claude is analyzing your matches...' : 'Analysis complete'}
        </p>
      </div>
      <pre className="text-sm text-gray-700 whitespace-pre-wrap font-body leading-relaxed max-h-[500px] overflow-y-auto">
        {text}
        {isLoading && <span className="inline-block w-2 h-4 bg-accent ml-0.5 animate-pulse" />}
      </pre>
    </div>
  );
}

function AutomationPrompt({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Your Daily Automation Prompt</p>
          <p className="text-xs text-gray-500 mt-1">
            Paste into ChatGPT, Claude, Perplexity — or schedule with n8n / Zapier / Make at 9 AM daily.
          </p>
        </div>
        <button
          onClick={copy}
          className={`flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
            copied
              ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
              : 'bg-accent-soft border-blue-200 text-accent hover:bg-blue-100'
          }`}
        >
          {copied ? '✓ Copied!' : 'Copy prompt'}
        </button>
      </div>
      <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 max-h-64 overflow-y-auto">
        <pre className="text-xs text-gray-600 whitespace-pre-wrap font-mono leading-relaxed">{prompt}</pre>
      </div>
    </div>
  );
}

type ViewMode = 'cards' | 'stream';

export default function DigestPage({ profile, preferences, onBack }: Props) {
  const { jobs, streamedText, automationPrompt, isLoading, error, generateDigest, generateStream, fetchPrompt } = useJobDigest();
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (hasStarted) return;
    setHasStarted(true);
    generateDigest(profile, preferences);
    fetchPrompt(profile, preferences);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const switchToStream = () => {
    setViewMode('stream');
    if (!streamedText) {
      generateStream(profile, preferences);
    }
  };

  const bestMatches = jobs.filter((j: JobMatch) => j.isBestMatch);
  const otherMatches = jobs.filter((j: JobMatch) => !j.isBestMatch);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <div className="animate-fade-in space-y-5">
      <div className="bg-accent-soft border border-blue-200 rounded-2xl p-5 flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-1">Today's Job Digest</p>
          <p className="text-sm text-blue-700">{today}</p>
          <p className="text-xs text-blue-500 mt-1">
            {isLoading && jobs.length === 0 ? 'Finding matches...' : `${jobs.length} matches · Last 24h · AI-scored`}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('cards')}
            className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors ${
              viewMode === 'cards' ? 'bg-accent text-white border-accent' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            Cards
          </button>
          <button
            onClick={switchToStream}
            className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors ${
              viewMode === 'stream' ? 'bg-accent text-white border-accent' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            Stream
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {isLoading && jobs.length === 0 && viewMode === 'cards' && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-2xl p-5 animate-pulse">
              <div className="flex gap-3 mb-3">
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-2/3" />
                  <div className="h-3 bg-gray-100 rounded w-1/3" />
                </div>
                <div className="w-12 h-12 bg-gray-100 rounded-full" />
              </div>
              <div className="flex gap-2 mb-3">
                {[1, 2, 3].map((j) => <div key={j} className="h-5 w-16 bg-gray-100 rounded-full" />)}
              </div>
              <div className="h-3 bg-gray-100 rounded w-full mt-3" />
            </div>
          ))}
        </div>
      )}

      {viewMode === 'stream' && (
        <StreamingView text={streamedText} isLoading={isLoading} />
      )}

      {viewMode === 'cards' && jobs.length > 0 && (
        <>
          {bestMatches.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                ⭐ Best Matches ({bestMatches.length})
              </p>
              <div className="space-y-3">
                {bestMatches.map((job: JobMatch, i: number) => <JobCard key={i} job={job} />)}
              </div>
            </div>
          )}

          {otherMatches.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                Other Strong Matches ({otherMatches.length})
              </p>
              <div className="space-y-3">
                {otherMatches.map((job: JobMatch, i: number) => <JobCard key={i} job={job} />)}
              </div>
            </div>
          )}
        </>
      )}

      {automationPrompt && <AutomationPrompt prompt={automationPrompt} />}

      <div className="flex gap-3 pt-2 pb-6">
        <button
          onClick={onBack}
          className="border border-gray-200 text-gray-600 px-5 py-3 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          ← Edit Preferences
        </button>
        <button
          onClick={() => { generateDigest(profile, preferences); fetchPrompt(profile, preferences); }}
          className="flex-1 bg-accent text-white px-5 py-3 rounded-xl text-sm font-medium hover:bg-accent-dark transition-colors"
          disabled={isLoading}
        >
          {isLoading ? 'Refreshing...' : '↻ Refresh digest'}
        </button>
      </div>
    </div>
  );
}
