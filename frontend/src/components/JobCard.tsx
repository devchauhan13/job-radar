import { JobMatch } from '../types';
import { SOURCE_COLORS, WORK_TYPE_COLORS } from '../utils/constants';

interface Props {
  job: JobMatch;
}

function ScoreCircle({ score }: { score: number }) {
  const color = score >= 9 ? 'text-emerald-600' : score >= 7.5 ? 'text-accent' : 'text-amber-600';
  const bg = score >= 9 ? 'bg-emerald-50 border-emerald-200' : score >= 7.5 ? 'bg-accent-soft border-blue-200' : 'bg-amber-50 border-amber-200';

  return (
    <div className={`w-12 h-12 rounded-full ${bg} border-[1.5px] flex flex-col items-center justify-center flex-shrink-0`}>
      <span className={`font-display font-bold text-sm leading-none ${color}`}>{score.toFixed(1)}</span>
      <span className="text-gray-400 text-[9px] leading-none">/10</span>
    </div>
  );
}

export default function JobCard({ job }: Props) {
  const srcColor = SOURCE_COLORS[job.source] || SOURCE_COLORS.Default;
  const wtColor = WORK_TYPE_COLORS[job.workType] || 'bg-gray-100 text-gray-500';

  return (
    <div
      className={`
        relative bg-white rounded-2xl border p-5 transition-all duration-200 hover:shadow-sm
        ${job.isBestMatch ? 'border-accent border-[1.5px]' : 'border-gray-200'}
      `}
    >
      {job.isBestMatch && (
        <div className="absolute -top-2.5 left-4 bg-accent text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full tracking-wide">
          BEST MATCH
        </div>
      )}

      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-gray-900 text-base leading-tight truncate">{job.title}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{job.company} · {job.location}</p>
        </div>
        <ScoreCircle score={job.matchScore} />
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${wtColor}`}>{job.workType}</span>
        <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${srcColor}`}>{job.source}</span>
        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">{job.postedAgo}</span>
        {job.salary && (
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">{job.salary}</span>
        )}
      </div>

      <p className="text-xs text-gray-500 italic border-t border-gray-100 pt-3 mb-3">{job.whyItMatches}</p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">via {job.source}</span>
        <a
          href={job.applyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-accent bg-accent-soft px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors"
        >
          Apply →
        </a>
      </div>
    </div>
  );
}
