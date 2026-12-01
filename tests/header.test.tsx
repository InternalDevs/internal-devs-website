import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { copy } from "@/lib/copy"
import { LanguageProvider } from "@/lib/i18n"
import { Header } from "@/components/home/header"
import { Hero } from "@/components/home/hero"
import { ThemeToggle } from "@/components/home/theme-toggle"

const setTheme = vi.fn()
let resolvedTheme = "light"
vi.mock("next-themes", () => ({ useTheme: () => ({ resolvedTheme, setTheme }) }))

function wrap(ui: React.ReactNode) {
  return render(<LanguageProvider>{ui}</LanguageProvider>)
}

beforeEach(() => {
  localStorage.setItem("language", "es")
  setTheme.mockClear()
  resolvedTheme = "light"
})
afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe("header", () => {
  it("EN/ES cambian el idioma y aria-pressed", () => {
    wrap(<><Header /><Hero /></>)
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(copy.es.heroH1a)
    const en = screen.getByRole("button", { name: "EN" })
    const es = screen.getByRole("button", { name: "ES" })
    expect(es).toHaveAttribute("aria-pressed", "true")
    fireEvent.click(en)
    expect(en).toHaveAttribute("aria-pressed", "true")
    expect(es).toHaveAttribute("aria-pressed", "false")
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(copy.en.heroH1a)
  })

  it("el botón de menú alterna aria-expanded y un click en un enlace del menú lo cierra", () => {
    wrap(<Header />)
    const burger = screen.getByRole("button", { name: copy.es.menuLabel })
    expect(burger).toHaveAttribute("aria-expanded", "false")
    expect(screen.getAllByRole("navigation")).toHaveLength(1)
    fireEvent.click(burger)
    expect(burger).toHaveAttribute("aria-expanded", "true")
    const navs = screen.getAllByRole("navigation")
    expect(navs).toHaveLength(2)
    fireEvent.click(navs[1].querySelector('a[href="#proceso"]')!)
    expect(burger).toHaveAttribute("aria-expanded", "false")
    expect(screen.getAllByRole("navigation")).toHaveLength(1)
  })

  it("los CTA del encabezado y del hero llevan a #contacto en la misma pestaña", () => {
    wrap(<><Header /><Hero /></>)
    const ctas = screen.getAllByRole("link", { name: copy.es.cta })
    expect(ctas.length).toBeGreaterThanOrEqual(2)
    for (const cta of ctas) {
      expect(cta).toHaveAttribute("href", "#contacto")
      expect(cta).not.toHaveAttribute("target")
    }
  })
})

describe("theme-toggle", () => {
  it("click alterna entre light y dark", () => {
    wrap(<ThemeToggle />)
    fireEvent.click(screen.getByRole("button", { name: copy.es.themeLabel }))
    expect(setTheme).toHaveBeenLastCalledWith("dark")
    cleanup()
    resolvedTheme = "dark"
    wrap(<ThemeToggle />)
    fireEvent.click(screen.getByRole("button", { name: copy.es.themeLabel }))
    expect(setTheme).toHaveBeenLastCalledWith("light")
  })
})

describe("landmarks y menú", () => {
  it("el botón de menú referencia el nav móvil por aria-controls", () => {
    wrap(<Header />)
    const burger = screen.getByRole("button", { name: copy.es.menuLabel })
    fireEvent.click(burger)
    const id = burger.getAttribute("aria-controls")!
    expect(document.getElementById(id)?.tagName).toBe("NAV")
  })

  it("header y footer quedan fuera de main", async () => {
    const { default: Home } = await import("@/app/page")
    wrap(<Home />)
    const main = screen.getByRole("main")
    expect(main.contains(screen.getByRole("banner"))).toBe(false)
    const footer = screen.getByRole("contentinfo")
    expect(main.contains(footer)).toBe(false)
  })
})
