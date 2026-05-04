import Link from "next/link";

export function SectionHeader({
  eyebrow,
  title,
  description,
  href,
  action
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className="label-caps mb-3 text-primary">{eyebrow}</p> : null}
        <h2 className="font-heading text-3xl font-semibold leading-tight text-on-surface md:text-4xl">{title}</h2>
        {description ? <p className="mt-4 text-base leading-7 text-on-surface-variant">{description}</p> : null}
      </div>
      {href && action ? (
        <Link href={href} className="label-caps text-primary transition hover:text-primary-container">
          {action}
        </Link>
      ) : null}
    </div>
  );
}
