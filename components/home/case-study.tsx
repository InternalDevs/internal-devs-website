"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { useLanguage } from "@/lib/i18n"

export function CaseStudy() {
  const { copy } = useLanguage()
  const dos = [copy.caseDo1, copy.caseDo2, copy.caseDo3]
  return (
    <section id="casos" className="pt-[clamp(72px,9vw,112px)]">
      <ScrollReveal className="wrap flex flex-col gap-7">
      <div className="flex flex-col gap-3">
        <span className="eyebrow">{copy.caseTag}</span>
        <h2>{copy.caseH2}</h2>
      </div>
      <div className="flex flex-wrap items-center gap-10 rounded-3xl border border-line bg-card p-[clamp(24px,4vw,48px)]">
        <div className="flex-[1_1_320px] overflow-hidden rounded-[14px] border border-line bg-white" style={{ boxShadow: "var(--idv-shadow)" }}>
          <div className="flex gap-1.5 bg-[#ECECF3] px-3 py-2.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#FF5F57]" />
            <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="size-2.5 rounded-full bg-[#28C840]" />
          </div>
          <img src="/images/caso-plataforma.jpg" alt={copy.caseImg} className="block h-auto w-full" />
        </div>
        <div className="flex flex-[1_1_360px] flex-col gap-[18px]">
          <span className="inline-flex self-start rounded-lg border border-[#E6E6EF] bg-white px-3 py-2">
            <img src="/images/club-envios-logo.png" alt="Club Envíos" className="block h-[26px] w-auto" />
          </span>
          <h3 className="m-0 text-[clamp(22px,2.6vw,28px)] leading-[1.25]">{copy.caseH3}</h3>
          <p className="m-0 leading-[1.55] text-muted">{copy.caseP}</p>
          <div className="rounded-[14px] bg-soft px-5 py-[18px]">
            <div className="mb-3 text-[13px] font-semibold text-subtle">{copy.caseDoH}</div>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px]">
              {dos.map((d) => (
                <li key={d} className="flex items-center gap-3">
                  <span className="inline-flex size-[22px] flex-none items-center justify-center rounded-full bg-ok-bg text-ok-ink">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-10">
            <div>
              <div className="font-display text-[32px] font-extrabold">5</div>
              <div className="text-sm text-subtle">{copy.caseStat1}</div>
            </div>
            <div>
              <div className="font-display text-[32px] font-extrabold">{copy.caseStat2Val}</div>
              <div className="text-sm text-subtle">{copy.caseStat2}</div>
            </div>
          </div>
        </div>
      </div>
      </ScrollReveal>
    </section>
  )
}
