import { Info, User } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_PROFILE } from '../data/sampleYearData';

interface DemoNoticeBarProps {
  title: string;
  description: string;
}

export function DemoNoticeBar({ title, description }: DemoNoticeBarProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
      <div className="min-w-0">
        <span className="font-medium text-slate-900">{title}</span>
        <span className="mx-2 text-slate-300" aria-hidden="true">
          ·
        </span>
        <span className="text-slate-600">{description}</span>
      </div>
    </div>
  );
}

interface ProfileAvatarProps {
  size?: 'sm' | 'md';
}

export function ProfileAvatar({ size = 'sm' }: ProfileAvatarProps) {
  const [hasError, setHasError] = useState(false);
  const dimensionClass = size === 'md' ? 'h-12 w-12' : 'h-9 w-9';

  if (hasError) {
    return (
      <div
        className={`${dimensionClass} flex shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-600`}
        aria-label={SAMPLE_PROFILE.name}
      >
        <User className="h-4 w-4" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={SAMPLE_PROFILE.avatarUrl}
      alt={`${SAMPLE_PROFILE.name}, fictional sample profile`}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${dimensionClass} shrink-0 rounded-full border border-slate-200 object-cover`}
    />
  );
}
