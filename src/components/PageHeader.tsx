type PageHeaderProps = {
  label?: string;
  title: string;
  detail?: string;
};

export function PageHeader({ label, title, detail }: PageHeaderProps) {
  return (
    <header className="animate-rise mb-14 max-w-2xl pt-28 md:pt-32">
      {label ? <p className="label mb-4">{label}</p> : null}
      <h1 className="font-display text-5xl tracking-tight text-ink md:text-6xl">
        {title}
      </h1>
      {detail ? (
        <p className="measure mt-5 text-lg text-sage">{detail}</p>
      ) : null}
    </header>
  );
}
