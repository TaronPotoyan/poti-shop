import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export const EmptyState = ({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center gap-4 px-4 py-20 text-center">
    <div className="flex size-20 items-center justify-center rounded-full bg-brand-soft text-brand">
      {icon}
    </div>
    <h2 className="text-2xl font-black tracking-tight uppercase">{title}</h2>
    <p className="max-w-md text-content-muted">{description}</p>
    {action}
  </div>
);
