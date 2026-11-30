"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { CALENDLY_URL } from "@/lib/site"
import { ThemeToggle } from "./theme-toggle"

export function Header() {
  const { language, setLanguage, copy } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: "#servicios", label: copy.nav1 },
    { href: "#proceso", label: copy.nav2 },
    { href: "#casos", label: copy.nav3 },
    { href: "#faq", label: copy.nav4 },
  ]
  const ctaProps = { href: CALENDLY_URL, target: "_blank", rel: "noopener noreferrer" } as const

  return (
    <div className="border-b border-[#1C1E36] bg-[#0A0B1A] text-[#F2F2F7]">
      <header className="wrap flex items-center gap-6 py-[18px]">
        <a href="#inicio" className="flex items-center gap-2.5 no-underline" style={{ color: "#F2F2F7" }}>
          <img src="/icon.svg" alt="" width={36} height={36} className="block size-9" />
          <span className="whitespace-nowrap font-display text-xl max-[400px]:sr-only font-bold tracking-[-0.01em]">internal devs</span>
        </a>
        <nav aria-label={copy.navLabel} className="ml-4 hidden flex-1 gap-7 text-[15px] min-[900px]:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="no-underline" style={{ color: "#B8B9CC" }}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2.5">
          <div className="seg flex overflow-hidden rounded-full border border-[#3A3D5C]" role="group" aria-label={copy.langLabel}>
            <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")} className="rounded-full">EN</button>
            <button type="button" aria-pressed={language === "es"} onClick={() => setLanguage("es")} className="rounded-full">ES</button>
          </div>
          <ThemeToggle />
          <button
            type="button"
            aria-label={copy.menuLabel}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-[#3A3D5C] bg-transparent text-[#F2F2F7] min-[900px]:hidden"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <a {...ctaProps} className="btn-grad cta-lift hidden rounded-full px-5 py-3 text-[15px] font-semibold no-underline min-[900px]:inline-flex">
            {copy.cta}
          </a>
        </div>
      </header>
      {menuOpen && (
        <nav id="menu-movil" aria-label={copy.navLabel} className="wrap flex flex-col gap-1 pb-5 min-[900px]:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="border-t border-[#22243A] py-3 text-[17px] no-underline"
              style={{ color: "#F2F2F7" }}
            >
              {l.label}
            </a>
          ))}
          <a {...ctaProps} onClick={() => setMenuOpen(false)} className="btn-grad cta-lift mt-3 rounded-full px-5 py-3.5 text-center font-semibold no-underline">
            {copy.cta}
          </a>
        </nav>
      )}
    </div>
  )
}
