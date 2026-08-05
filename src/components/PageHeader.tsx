type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="animate-journal mb-10 max-w-2xl">
      {eyebrow ? (
        <p className="font-stamp text-2xl text-stamp">{eyebrow}</p>
      ) : null}
      <h1 className="font-display mt-1 text-4xl tracking-[0.06em] text-pine sm:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-3 text-lg leading-relaxed text-ink-soft">
          {description}
        </p>
      ) : null}
    </header>
  );
}
