"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { useLanguage } from "@/lib/i18n"

export function Faq() {
  const { copy } = useLanguage()
  return (
    <section id="faq" className="pt-[clamp(72px,9vw,112px)]">
      <ScrollReveal className="wrap flex max-w-[880px] flex-col gap-4">
      <span className="eyebrow">{copy.faqTag}</span>
      <h2 className="mb-3">{copy.faqH2}</h2>
      {copy.faqs.map((f) => (
        <details key={f.q} className="group rounded-[14px] bg-soft px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="flex-none transition-transform duration-200 motion-reduce:transition-none group-open:rotate-180"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <p className="mb-0 mt-3 leading-[1.6] text-muted">{f.a}</p>
        </details>
      ))}
      </ScrollReveal>
    </section>
  )
}
