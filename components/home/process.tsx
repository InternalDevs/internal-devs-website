"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { useLanguage } from "@/lib/i18n"

export function Process() {
  const { copy } = useLanguage()
  const weeks = [copy.wk1, copy.wk2, copy.wk3, copy.wk4]
  return (
    <section id="proceso" className="mt-[clamp(72px,9vw,112px)] bg-alt py-[clamp(64px,8vw,96px)]">
      <ScrollReveal className="wrap flex flex-wrap items-center gap-12">
        <div className="flex flex-[1_1_340px] flex-col gap-7">
          <div className="flex flex-col gap-3">
            <span className="eyebrow">{copy.procTag}</span>
            <h2>{copy.procH2}</h2>
          </div>
          <ol className="m-0 flex list-none flex-col gap-[18px] p-0">
            {copy.steps.map((step) => (
              <li key={step.n} className="flex gap-4">
                <span className="inline-flex size-[38px] flex-none items-center justify-center rounded-full border border-line bg-card font-bold text-accent">{step.n}</span>
                <div>
                  <div className="text-[17px] font-semibold">{step.h}</div>
                  <div className="text-[15px] leading-[1.5] text-muted">{step.p}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div
          className="box-border flex max-w-[480px] flex-[1_1_320px] flex-col gap-5 rounded-[18px] border border-line bg-card p-7"
          style={{ boxShadow: "var(--idv-shadow)" }}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[.1em] text-subtle">{copy.propTag}</div>
              <div className="font-display text-xl font-bold">{copy.propH}</div>
            </div>
            <span className="rounded-full bg-ok-bg px-3 py-1.5 text-[13px] font-semibold text-ok-ink">{copy.propOk}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-soft p-4">
              <div className="text-[13px] text-subtle">{copy.propPrice}</div>
              <div className="font-display text-2xl font-extrabold">{copy.propPriceVal}</div>
              <div className="text-xs font-semibold text-accent">{copy.propPriceSub}</div>
            </div>
            <div className="rounded-xl bg-soft p-4">
              <div className="text-[13px] text-subtle">{copy.propDate}</div>
              <div className="font-display text-2xl font-extrabold">{copy.propDateVal}</div>
              <div className="text-xs font-semibold text-accent">{copy.propDateSub}</div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="text-[13px] text-subtle">{copy.propProgress}</div>
            <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
              <div className="h-2 rounded-full bg-accent" />
              <div className="h-2 rounded-full bg-accent" />
              <div className="h-2 rounded-full bg-accent opacity-35" />
              <div className="h-2 rounded-full bg-line" />
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-xs text-subtle">
              {weeks.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
