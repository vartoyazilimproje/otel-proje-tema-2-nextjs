export function PageIntro({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <section className="mx-auto max-w-container px-gutter pt-20 pb-12 text-center">
      {eyebrow ? <p className="label-caps mb-4 text-primary">{eyebrow}</p> : null}
      <h1 className="font-heading text-4xl font-bold leading-tight text-on-surface md:text-5xl">{title}</h1>
      {description ? <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-on-surface-variant">{description}</p> : null}
    </section>
  );
}
