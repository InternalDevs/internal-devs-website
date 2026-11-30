"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { useLanguage } from "@/lib/i18n"
import { useContactType, type ProjectType } from "@/lib/contact-context"

export function Services() {
  const { copy } = useLanguage()
  const { setTipo } = useContactType()
  const cards: { tag: string; h: string; p: string; meta: string; cta: string; featured: boolean; tipo: ProjectType }[] = [
    { tag: copy.s1tag, h: copy.s1h, p: copy.s1p, meta: copy.s1meta, cta: copy.s1cta, featured: false, tipo: "puntual" },
    { tag: copy.s2tag, h: copy.s2h, p: copy.s2p, meta: copy.s2meta, cta: copy.s2cta, featured: true, tipo: "mvp" },
    { tag: copy.s3tag, h: copy.s3h, p: copy.s3p, meta: copy.s3meta, cta: copy.s3cta, featured: false, tipo: "equipo" },
  ]
  return (
    <section id="servicios" className="mt-[clamp(72px,9vw,112px)] bg-alt py-[clamp(64px,8vw,96px)]">
      <ScrollReveal className="wrap flex flex-col gap-9">
        <div className="flex max-w-[720px] flex-col gap-3">
          <span className="eyebrow">{copy.svcTag}</span>
          <h2>{copy.svcH2}</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
          {cards.map((c) => (
            <div
              key={c.h}
              className={`lift flex flex-col gap-3 rounded-2xl bg-card ${c.featured ? "border-2 border-accent p-[27px]" : "border border-line p-7"}`}
            >
              <span className={`text-xs font-semibold uppercase tracking-[.1em] ${c.featured ? "text-accent" : "text-subtle"}`}>{c.tag}</span>
              <h3 className="m-0 text-[22px]">{c.h}</h3>
              <p className="m-0 flex-1 text-[15px] leading-[1.55] text-muted">{c.p}</p>
              <p className="m-0 text-sm font-semibold">{c.meta}</p>
              <a href="#contacto" onClick={() => setTipo(c.tipo)} className="font-semibold">{c.cta} →</a>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}
