interface PageHeaderProps {
  title: string;
  description?: string;
  accentColor?: string;
}

export function PageHeader({ title, description, accentColor = "#6366f1" }: PageHeaderProps) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-6 w-1 rounded-full" style={{ backgroundColor: accentColor }} />
        <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-display)] text-text-primary">
          {title}
        </h1>
      </div>
      {description && (
        <p className="text-text-secondary text-base md:text-lg ml-4 max-w-2xl">{description}</p>
      )}
    </div>
  );
}
