"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { useLanguage } from "@/lib/i18n"

export function DataPromise() {
  const { copy } = useLanguage()
  return (
    <section aria-label={copy.dataTag} className="pt-[clamp(72px,9vw,112px)]">
      <ScrollReveal className="wrap">
      <div className="flex flex-wrap items-center gap-10 rounded-3xl bg-soft p-[clamp(28px,5vw,56px)]">
        <div className="flex flex-[1_1_320px] flex-col gap-4">
          <span className="eyebrow">{copy.dataTag}</span>
          <h2>{copy.dataH2}</h2>
          <p className="m-0 text-[17px] leading-[1.55] text-muted">{copy.dataSub}</p>
        </div>
        <div
          className="box-border flex max-w-[480px] flex-[1_1_320px] flex-col gap-[18px] rounded-[18px] border border-line bg-card p-7"
          style={{ boxShadow: "var(--idv-shadow)" }}
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-chip text-accent">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6l8-3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </span>
            <div>
              <div className="font-display text-[19px] font-bold">{copy.dataCardH}</div>
              <div className="text-[13px] text-subtle">{copy.dataCardSub}</div>
            </div>
          </div>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {copy.dataItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.45]">
                <span className="mt-px inline-flex size-[22px] flex-none items-center justify-center rounded-full bg-ok-bg text-ok-ink">
                  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </ScrollReveal>
    </section>
  )
}
