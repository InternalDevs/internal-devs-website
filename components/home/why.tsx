"use client"

import type { ReactNode } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { useLanguage } from "@/lib/i18n"

const icons: ReactNode[] = [
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
    <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.8c1.6.8 2.7 2.6 3 5.2" />
  </>,
  <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />,
  <>
    <path d="M12 3l9 5-9 5-9-5 9-5z" />
    <path d="M3 13l9 5 9-5" />
  </>,
  <path d="M20 6L9 17l-5-5" />,
]

export function Why() {
  const { copy } = useLanguage()
  const items = [
    { h: copy.w1h, p: copy.w1p },
    { h: copy.w2h, p: copy.w2p },
    { h: copy.w3h, p: copy.w3p },
    { h: copy.w4h, p: copy.w4p },
  ]
  return (
    <section aria-label={copy.whyTag} className="pt-[clamp(72px,9vw,112px)]">
      <ScrollReveal className="wrap flex flex-col gap-9">
      <div className="flex max-w-[760px] flex-col gap-3">
        <span className="eyebrow">{copy.whyTag}</span>
        <h2>{copy.whyH2}</h2>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-7">
        {items.map((it, i) => (
          <div key={it.h} className="flex flex-col gap-3">
            <span className="inline-flex size-12 items-center justify-center rounded-[14px] bg-chip text-accent">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {icons[i]}
              </svg>
            </span>
            <h3 className="m-0 text-[19px]">{it.h}</h3>
            <p className="m-0 leading-[1.55] text-muted">{it.p}</p>
          </div>
        ))}
      </div>
      </ScrollReveal>
    </section>
  )
}
