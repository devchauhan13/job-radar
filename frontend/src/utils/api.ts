import axios from 'axios';
import { UserProfile, UserPreferences, JobMatch } from '../types';
import { API_ROUTES } from './constants';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: { 'Content-Type': 'application/json' },
});

export async function parseResume(file: File): Promise<UserProfile> {
  const formData = new FormData();
  formData.append('file', file);

  const { data } = await api.post(API_ROUTES.resumeParse, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return data.profile as UserProfile;
}

export async function generateJobMatches(
  profile: UserProfile,
  preferences: UserPreferences
): Promise<JobMatch[]> {
  const { data } = await api.post(API_ROUTES.digestGenerate, { profile, preferences });
  return data.jobs as JobMatch[];
}

export async function streamJobAnalysis(
  profile: UserProfile,
  preferences: UserPreferences,
  onChunk: (text: string) => void,
  onDone: () => void
): Promise<void> {
  const base = import.meta.env.VITE_API_URL || '';
  const res = await fetch(`${base}${API_ROUTES.digestStream}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profile, preferences }),
  });

  if (!res.ok || !res.body) throw new Error('Failed to start stream');

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    for (const line of chunk.split('\n')) {
      if (line.startsWith('data: ')) {
        try {
          const data = JSON.parse(line.slice(6));
          if (data.chunk) onChunk(data.chunk);
          if (data.done) onDone();
        } catch {
        }
      }
    }
  }
}

export async function generateAutomationPrompt(
  profile: UserProfile,
  preferences: UserPreferences
): Promise<string> {
  const { data } = await api.post(API_ROUTES.digestPrompt, { profile, preferences });
  return data.prompt as string;
}