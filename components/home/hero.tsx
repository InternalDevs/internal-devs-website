"use client"

import { useLanguage } from "@/lib/i18n"
import { CALENDLY_URL } from "@/lib/site"
import { HeroPanel } from "./hero-panel"

export function Hero() {
  const { copy } = useLanguage()
  return (
    <section id="inicio" style={{ background: "#0A0B1A", color: "#F2F2F7" }}>
      <div className="wrap flex flex-wrap items-center gap-12 pt-[clamp(56px,9vw,104px)] pb-[clamp(88px,11vw,136px)]">
        <div className="flex flex-[1_1_340px] flex-col gap-6">
          <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "#A99FFF" }}>{copy.heroTag}</span>
          <h1>
            {copy.heroH1a} <span className="grad">{copy.heroH1b}</span>
          </h1>
          <p className="m-0 max-w-[560px] text-[clamp(17px,2vw,19px)] leading-[1.55]" style={{ color: "#B8B9CC" }}>{copy.heroSub}</p>
          <div className="flex flex-wrap gap-3">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="cta-lift rounded-full px-[26px] py-4 font-semibold no-underline" style={{ background: "#F2F2F7", color: "#0A0B1A" }}>
              {copy.cta}
            </a>
            <a href="#proceso" className="rounded-full border border-[#3A3D5C] px-[25px] py-[15px] font-semibold no-underline" style={{ color: "#F2F2F7" }}>
              {copy.heroCta2}
            </a>
          </div>
          <p className="m-0 text-sm" style={{ color: "#9C9DB6" }}>{copy.heroMicro}</p>
        </div>
        <HeroPanel />
      </div>
    </section>
  )
}
