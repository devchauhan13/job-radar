import { useState, useCallback } from 'react';
import { UserProfile } from '../types';
import { parseResume } from '../utils/api';

interface UseResumeUploadReturn {
  isUploading: boolean;
  error: string | null;
  upload: (file: File) => Promise<UserProfile | null>;
  reset: () => void;
}

export function useResumeUpload(): UseResumeUploadReturn {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = useCallback(async (file: File): Promise<UserProfile | null> => {
    setIsUploading(true);
    setError(null);

    try {
      const profile = await parseResume(file);
      return profile;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload failed';
      setError(msg);
      return null;
    } finally {
      setIsUploading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setError(null);
  }, []);

  return { isUploading, error, upload, reset };
}
