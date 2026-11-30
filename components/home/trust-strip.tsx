"use client"

import { useLanguage } from "@/lib/i18n"

export function TrustStrip() {
  const { copy } = useLanguage()
  return (
    <div className="wrap relative -mt-12">
      <section
        aria-label={copy.trustLabel}
        className="flex flex-wrap items-center gap-x-12 gap-y-6 rounded-2xl border border-line bg-card px-[clamp(20px,3vw,32px)] py-6"
        style={{ boxShadow: "var(--idv-shadow)" }}
      >
        <div className="flex flex-wrap gap-10">
          <div>
            <div className="font-display text-[26px] font-extrabold">{copy.stat1}</div>
            <div className="text-[13px] text-subtle">{copy.stat1b}</div>
          </div>
          <div>
            <div className="font-display text-[26px] font-extrabold">{copy.stat2}</div>
            <div className="text-[13px] text-subtle">{copy.stat2b}</div>
          </div>
        </div>
        <div className="flex flex-[1_1_300px] flex-wrap items-center justify-end gap-x-4 gap-y-3">
          <span className="text-xs font-semibold uppercase tracking-[.1em] text-subtle">{copy.trustBy}</span>
          <span className="inline-flex rounded-lg border border-[#E6E6EF] bg-white px-3 py-2">
            <img src="/images/club-envios-logo.png" alt="Club Envíos" className="block h-[22px] w-auto" />
          </span>
          <span className="max-w-[320px] text-sm text-muted">{copy.trustText}</span>
        </div>
      </section>
    </div>
  )
}
