import { useState, useCallback } from 'react';
import { UserProfile, UserPreferences, JobMatch } from '../types';
import { generateJobMatches, streamJobAnalysis, generateAutomationPrompt } from '../utils/api';

interface UseJobDigestReturn {
  jobs: JobMatch[];
  streamedText: string;
  automationPrompt: string;
  isLoading: boolean;
  error: string | null;
  generateDigest: (profile: UserProfile, preferences: UserPreferences) => Promise<void>;
  generateStream: (profile: UserProfile, preferences: UserPreferences) => Promise<void>;
  fetchPrompt: (profile: UserProfile, preferences: UserPreferences) => Promise<void>;
  reset: () => void;
}

export function useJobDigest(): UseJobDigestReturn {
  const [jobs, setJobs] = useState<JobMatch[]>([]);
  const [streamedText, setStreamedText] = useState('');
  const [automationPrompt, setAutomationPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateDigest = useCallback(async (profile: UserProfile, preferences: UserPreferences) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateJobMatches(profile, preferences);
      setJobs(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate digest');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const generateStream = useCallback(async (profile: UserProfile, preferences: UserPreferences) => {
    setIsLoading(true);
    setStreamedText('');
    setError(null);

    try {
      await streamJobAnalysis(
        profile,
        preferences,
        (chunk) => setStreamedText((prev) => prev + chunk),
        () => setIsLoading(false)
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Stream failed');
      setIsLoading(false);
    }
  }, []);

  const fetchPrompt = useCallback(async (profile: UserProfile, preferences: UserPreferences) => {
    try {
      const prompt = await generateAutomationPrompt(profile, preferences);
      setAutomationPrompt(prompt);
    } catch (err) {
      console.error('Failed to generate prompt:', err);
    }
  }, []);

  const reset = useCallback(() => {
    setJobs([]);
    setStreamedText('');
    setAutomationPrompt('');
    setError(null);
  }, []);

  return { jobs, streamedText, automationPrompt, isLoading, error, generateDigest, generateStream, fetchPrompt, reset };
}
