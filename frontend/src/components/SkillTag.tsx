interface Props {
  label: string;
  variant?: 'primary' | 'secondary';
}

export default function SkillTag({ label, variant = 'primary' }: Props) {
  return (
    <span
      className={`
        inline-block text-xs font-medium px-3 py-1 rounded-full border
        ${variant === 'primary'
          ? 'bg-accent-soft text-accent border-blue-200'
          : 'bg-gray-100 text-gray-500 border-gray-200'
        }
      `}
    >
      {label}
    </span>
  );
}
