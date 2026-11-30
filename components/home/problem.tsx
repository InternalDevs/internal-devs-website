"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { useLanguage } from "@/lib/i18n"

export function Problem() {
  const { copy } = useLanguage()
  const items = [
    { h: copy.p1h, p: copy.p1p },
    { h: copy.p2h, p: copy.p2p },
    { h: copy.p3h, p: copy.p3p },
  ]
  return (
    <section aria-label={copy.probTag} className="pt-[clamp(72px,9vw,112px)]">
      <ScrollReveal className="wrap flex flex-col gap-9">
      <div className="flex max-w-[820px] flex-col gap-3">
        <span className="eyebrow">{copy.probTag}</span>
        <h2>{copy.probH2}</h2>
        <p className="m-0 text-lg text-muted">{copy.probSub}</p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5">
        {items.map((it) => (
          <div key={it.h} className="flex flex-col gap-2.5 rounded-2xl bg-soft p-7">
            <h3 className="m-0 text-xl">{it.h}</h3>
            <p className="m-0 leading-[1.55] text-muted">{it.p}</p>
          </div>
        ))}
      </div>
      </ScrollReveal>
    </section>
  )
}
