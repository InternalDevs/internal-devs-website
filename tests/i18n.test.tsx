import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, screen, act, cleanup } from "@testing-library/react"
import { copy } from "@/lib/copy"
import { LanguageProvider, useLanguage } from "@/lib/i18n"

function shape(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(shape)
  if (v && typeof v === "object") {
    return Object.fromEntries(
      Object.keys(v).sort().map((k) => [k, shape((v as Record<string, unknown>)[k])]),
    )
  }
  return typeof v
}

function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v)
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out))
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out))
  return out
}

describe("copy", () => {
  it("copy es y en tienen exactamente las mismas claves", () => {
    expect(shape(copy.en)).toEqual(shape(copy.es))
  })

  it('ningún texto queda vacío ni contiene "{{"', () => {
    for (const lang of ["es", "en"] as const) {
      for (const s of strings(copy[lang])) {
        expect(s.trim()).not.toBe("")
        expect(s).not.toContain("{{")
      }
    }
  })

  it("no existe zh", () => {
    expect(Object.keys(copy)).toEqual(["es", "en"])
  })
})

function Probe() {
  const { language, setLanguage, copy: c } = useLanguage()
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <span data-testid="cta">{c.cta}</span>
      <button onClick={() => setLanguage("en")}>en</button>
    </div>
  )
}

function setNavigatorLanguage(l: string) {
  vi.spyOn(window.navigator, "language", "get").mockReturnValue(l)
}

describe("LanguageProvider", () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = "es"
  })
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('idioma inicial es "es" si navigator.language es "es-AR"', () => {
    setNavigatorLanguage("es-AR")
    render(<LanguageProvider><Probe /></LanguageProvider>)
    expect(screen.getByTestId("lang").textContent).toBe("es")
  })

  it('idioma inicial es "en" si navigator.language es "fr-FR"', () => {
    setNavigatorLanguage("fr-FR")
    render(<LanguageProvider><Probe /></LanguageProvider>)
    expect(screen.getByTestId("lang").textContent).toBe("en")
  })

  it('setLanguage("en") guarda en localStorage y cambia document.documentElement.lang a "en"', () => {
    setNavigatorLanguage("es-AR")
    render(<LanguageProvider><Probe /></LanguageProvider>)
    act(() => screen.getByText("en").click())
    expect(localStorage.getItem("language")).toBe("en")
    expect(document.documentElement.lang).toBe("en")
    expect(screen.getByTestId("cta").textContent).toBe(copy.en.cta)
  })

  it("respeta el idioma guardado en localStorage aunque navigator diga otra cosa", () => {
    localStorage.setItem("language", "en")
    setNavigatorLanguage("es-AR")
    render(<LanguageProvider><Probe /></LanguageProvider>)
    expect(screen.getByTestId("lang").textContent).toBe("en")
    expect(document.documentElement.lang).toBe("en")
  })
})
