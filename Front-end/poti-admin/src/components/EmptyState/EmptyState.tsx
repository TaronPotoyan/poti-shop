export const EmptyState = ({
  title,
  description,
}: {
  title: string;
  description?: string;
}) => (
  <div className="flex flex-col items-center gap-1 px-4 py-16 text-center">
    <p className="font-semibold">{title}</p>
    {description && <p className="text-sm text-content-muted">{description}</p>}
  </div>
);
