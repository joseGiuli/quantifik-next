interface PageHeaderProps {
  eyebrow: string;
  title: string;
  lead?: string;
}

export default function PageHeader({ eyebrow, title, lead }: PageHeaderProps) {
  return (
    <header>
      <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h1>
      {lead && (
        <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p>
      )}
    </header>
  );
}
