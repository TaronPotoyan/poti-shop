import type { ComponentType, SVGProps } from 'react';

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const StatCard = ({ label, value, hint, icon: Icon }: StatCardProps) => (
  <div className="card p-5">
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-content-muted">{label}</p>
      <span className="flex size-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
        <Icon className="size-5" />
      </span>
    </div>
    <p className="mt-3 text-2xl font-bold tracking-tight tabular-nums">
      {value}
    </p>
    {hint && <p className="mt-1 text-xs text-content-muted">{hint}</p>}
  </div>
);
