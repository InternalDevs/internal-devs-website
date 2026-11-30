import { describe, it, expect, beforeEach, afterEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import { copy } from "@/lib/copy"
import { LanguageProvider } from "@/lib/i18n"
import { Hero } from "@/components/home/hero"
import { TrustStrip } from "@/components/home/trust-strip"

beforeEach(() => localStorage.setItem("language", "es"))
afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe("hero", () => {
  it("muestra heroTag, h1, subtítulo, dos CTA y el panel con las 4 etapas en es", () => {
    const t = copy.es
    render(<LanguageProvider><Hero /></LanguageProvider>)
    expect(screen.getByText(t.heroTag)).toBeInTheDocument()
    const h1 = screen.getByRole("heading", { level: 1 })
    expect(h1.textContent).toContain(t.heroH1a)
    expect(h1.textContent).toContain(t.heroH1b)
    expect(screen.getByText(t.heroSub)).toBeInTheDocument()
    expect(screen.getByRole("link", { name: t.cta })).toHaveAttribute("href", "https://calendly.com/carlosid/30min")
    expect(screen.getByRole("link", { name: t.heroCta2 })).toHaveAttribute("href", "#proceso")
    const panel = screen.getByRole("img", { name: t.hvAlt })
    for (const s of [t.hvS1, t.hvS2, t.hvS3, t.hvS4]) expect(panel).toHaveTextContent(s)
    expect(panel.querySelectorAll(".hv-step")).toHaveLength(4)
    expect(panel.querySelector(".hv-bar")).toHaveStyle({ width: "60%" })
  })
})

describe("trust-strip", () => {
  it("muestra +10 años, Desde 2022 y el logo de Club Envíos con alt", () => {
    render(<LanguageProvider><TrustStrip /></LanguageProvider>)
    expect(screen.getByText(copy.es.stat1)).toBeInTheDocument()
    expect(screen.getByText(copy.es.stat2)).toBeInTheDocument()
    expect(screen.getByRole("img", { name: "Club Envíos" })).toBeInTheDocument()
  })
})
