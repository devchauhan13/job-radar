interface Option {
  value: string;
  label: string;
  sub?: string;
  icon?: string;
}

interface Props {
  title: string;
  options: Option[];
  selected: string | string[];
  multi?: boolean;
  cols?: 2 | 4;
  onChange: (val: string | string[]) => void;
}

export default function PreferenceGrid({
  title,
  options,
  selected,
  multi = false,
  cols = 4,
  onChange,
}: Props) {
  const isSelected = (val: string) =>
    multi
      ? (selected as string[]).includes(val)
      : selected === val;

  const handleClick = (val: string) => {
    if (multi) {
      const arr = selected as string[];
      const willDeselect = arr.includes(val);
      if (willDeselect && arr.length === 1) return;
      const next = willDeselect
        ? arr.filter((v) => v !== val)
        : [...arr, val];
      onChange(next);
    } else {
      onChange(val);
    }
  };

  const gridCols = cols === 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4';

  return (
    <div className="mb-6">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
        {title}
      </p>
      <div className={`grid ${gridCols} gap-2`}>
        {options.map((opt) => {
          const active = isSelected(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleClick(opt.value)}
              style={{ height: '90px' }}
              className={`
                relative text-left rounded-xl px-3 cursor-pointer
                flex flex-col justify-center
                transition-colors duration-150
                /* Fixed 1.5px border always — swap color only, never width */
                border-[1.5px]
                ${active
                  ? 'border-accent bg-accent-soft'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                }
              `}
            >
              {active && (
                <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-accent flex items-center justify-center">
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <path d="M1.5 4L3.2 5.7L6.5 2.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              )}

              {opt.icon && (
                <span className="text-base leading-none mb-1">{opt.icon}</span>
              )}
              <div
                className={`text-sm font-medium leading-tight ${
                  active ? 'text-accent' : 'text-gray-800'
                }`}
              >
                {opt.label}
              </div>
              {opt.sub && (
                <div className="text-xs text-gray-400 mt-0.5 leading-tight">
                  {opt.sub}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
