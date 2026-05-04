import type { Faq } from "@/lib/types";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-outline-variant rounded-xl bg-white px-6 shadow-ambient">
      {faqs.map((faq) => (
        <details key={faq.id} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-xl font-semibold text-on-surface">
            {faq.question}
            <span className="text-2xl text-primary group-open:hidden">+</span>
            <span className="hidden text-2xl text-primary group-open:inline">-</span>
          </summary>
          <p className="mt-4 max-w-3xl text-base leading-7 text-on-surface-variant">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
