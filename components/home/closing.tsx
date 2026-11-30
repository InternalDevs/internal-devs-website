"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { useLanguage } from "@/lib/i18n"
import { CALENDLY_URL, CONTACT_EMAIL, LINKEDIN_URL } from "@/lib/site"

export function Closing() {
  const { copy } = useLanguage()
  return (
    <section id="contacto" className="mt-[clamp(72px,9vw,112px)] bg-[#0A0B1A] text-[#F2F2F7]">
      <ScrollReveal className="wrap flex flex-col items-center gap-5 py-[clamp(64px,9vw,104px)] text-center">
        <h2 className="max-w-[820px]">
          {copy.finalH2a} <span className="grad">{copy.finalH2b}</span>
        </h2>
        <p className="m-0 max-w-[620px] text-lg" style={{ color: "#B8B9CC" }}>{copy.finalSub}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-grad cta-lift rounded-full px-7 py-4 font-bold no-underline"
          >
            {copy.finalCta}
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="rounded-full border border-[#3A3D5C] px-[27px] py-[15px] font-semibold no-underline"
            style={{ color: "#F2F2F7" }}
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </ScrollReveal>
      <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-[#22243A] py-7 text-sm" style={{ color: "#9C9DB6" }}>
        <div className="flex items-center gap-2.5">
          <img src="/icon.svg" alt="" width={24} height={24} className="size-6" />
          <span>© 2026 InternalDevs · [Ciudad, Estado]</span>
        </div>
        <div className="flex flex-wrap gap-5">
          <a href={LINKEDIN_URL} style={{ color: "#B8B9CC" }}>LinkedIn</a>
        </div>
      </footer>
    </section>
  )
}
