"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { useLanguage } from "@/lib/i18n"
import { CONTACT_EMAIL } from "@/lib/site"
import { ContactForm } from "./contact-form"

function Tick() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8FE0A9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-px flex-none">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function Closing() {
  const { copy } = useLanguage()
  return (
    <section id="contacto" className="mt-[clamp(72px,9vw,112px)] bg-[#0A0B1A] text-[#F2F2F7]">
      <ScrollReveal className="wrap ccols py-[clamp(64px,9vw,104px)]">
        <div className="flex flex-col gap-5">
          <h2>
            {copy.finalH2a} <span className="grad">{copy.finalH2b}</span>
          </h2>
          <p className="m-0 text-lg leading-[1.55]" style={{ color: "#B8B9CC" }}>{copy.finalSub}</p>
          <ul className="m-0 mt-2 flex list-none flex-col gap-3.5 p-0">
            {[copy.fB1, copy.fB2, copy.fB3].map((b) => (
              <li key={b} className="flex items-start gap-3">
                <Tick />
                <span className="text-base" style={{ color: "#D6D7E4" }}>{b}</span>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-2 text-[15px]" style={{ color: "#A3A4BC" }}>
            {copy.fDirect}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold" style={{ color: "#A99FFF" }}>{CONTACT_EMAIL}</a>
          </p>
        </div>
        <div className="rounded-[20px] border border-[#2A2D4A] bg-[#14162E] p-[clamp(22px,3vw,36px)] shadow-[0_12px_32px_rgba(0,0,0,.4)]">
          <ContactForm />
        </div>
      </ScrollReveal>
    </section>
  )
}
