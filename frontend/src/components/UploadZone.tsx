import { useRef, useState, DragEvent, ChangeEvent } from 'react';

interface Props {
  onFile: (file: File) => void;
  isLoading: boolean;
  error: string | null;
}

export default function UploadZone({ onFile, isLoading, error }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFile = (file: File) => {
    setFileName(file.name);
    onFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div
      onClick={() => !isLoading && inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`
        relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer
        transition-all duration-200 select-none
        ${isDragging ? 'border-accent bg-accent-glow' : 'border-gray-200 hover:border-accent hover:bg-accent-glow'}
        ${isLoading ? 'pointer-events-none opacity-60' : ''}
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,.txt"
        className="hidden"
        onChange={handleChange}
      />

      {isLoading ? (
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-gray-200 border-t-accent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 font-body">Parsing your resume with Claude AI...</p>
        </div>
      ) : fileName ? (
        <div className="flex flex-col items-center gap-2">
          <div className="text-4xl">✓</div>
          <p className="text-sm font-medium text-emerald-600">{fileName}</p>
          <p className="text-xs text-gray-400">Click to upload a different file</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <div className="text-5xl opacity-60">📄</div>
          <div>
            <p className="text-base font-display font-semibold text-gray-800">Drop your resume here</p>
            <p className="text-sm text-gray-400 mt-1">PDF, DOCX, or TXT · Up to 5MB</p>
          </div>
          <div className="mt-2 px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium">
            Browse files
          </div>
        </div>
      )}

      {error && (
        <p className="mt-4 text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>
      )}
    </div>
  );
}
