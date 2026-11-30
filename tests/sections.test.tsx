import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup, within } from "@testing-library/react"
import { copy } from "@/lib/copy"
import { LanguageProvider } from "@/lib/i18n"
import Home from "@/app/page"

function renderHome(lang: "es" | "en") {
  localStorage.setItem("language", lang)
  return render(<LanguageProvider><Home /></LanguageProvider>)
}

afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe.each(["es", "en"] as const)("secciones de contenido (%s)", (lang) => {
  const t = copy[lang]

  it("la página tiene las anclas servicios, proceso, casos, faq y contacto", () => {
    const { container } = renderHome(lang)
    for (const id of ["servicios", "proceso", "casos", "faq", "contacto"]) {
      expect(container.querySelector(`#${id}`)).not.toBeNull()
    }
  })

  it("servicios muestra 3 tarjetas con s1h/s2h/s3h y sus frases s1meta/s2meta/s3meta", () => {
    const { container } = renderHome(lang)
    const cards = container.querySelectorAll("#servicios .lift")
    expect(cards).toHaveLength(3)
    ;[[t.s1h, t.s1meta], [t.s2h, t.s2meta], [t.s3h, t.s3meta]].forEach(([h, meta], i) => {
      expect(within(cards[i] as HTMLElement).getByRole("heading", { name: h })).toBeInTheDocument()
      expect(within(cards[i] as HTMLElement).getByText(meta)).toBeInTheDocument()
    })
  })

  it("tus datos muestra las 5 promesas como lista", () => {
    renderHome(lang)
    const section = screen.getByLabelText(t.dataTag)
    const items = within(section).getAllByRole("listitem")
    expect(items).toHaveLength(5)
    t.dataItems.forEach((txt, i) => expect(items[i]).toHaveTextContent(txt))
  })

  it("caso muestra la captura con alt caseImg, la lista caseDo1..3 y las cifras 5 y caseStat2Val", () => {
    const { container } = renderHome(lang)
    expect(screen.getByAltText(t.caseImg)).toHaveAttribute("src", "/images/caso-plataforma.jpg")
    const casos = container.querySelector("#casos") as HTMLElement
    for (const s of [t.caseDo1, t.caseDo2, t.caseDo3, t.caseStat1, t.caseStat2]) {
      expect(within(casos).getByText(s)).toBeInTheDocument()
    }
    expect(within(casos).getByText("5")).toBeInTheDocument()
    expect(within(casos).getByText(t.caseStat2Val)).toBeInTheDocument()
  })

  it("faq: cada pregunta es un <details> y su respuesta está en el DOM", () => {
    const { container } = renderHome(lang)
    const details = container.querySelectorAll("#faq details")
    expect(details).toHaveLength(t.faqs.length)
    t.faqs.forEach((f, i) => {
      expect(details[i].querySelector("summary")).toHaveTextContent(f.q)
      expect(details[i]).toHaveTextContent(f.a)
    })
  })

  it("cierre: CTA a Calendly y mailto:info@internaldevs.com", () => {
    renderHome(lang)
    const cta = screen.getAllByRole("link", { name: t.finalCta })[0]
    expect(cta).toHaveAttribute("href", "https://calendly.com/carlosid/30min")
    expect(cta).toHaveAttribute("target", "_blank")
    expect(cta).toHaveAttribute("rel", "noopener noreferrer")
    expect(screen.getByRole("link", { name: "info@internaldevs.com" })).toHaveAttribute("href", "mailto:info@internaldevs.com")
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument()
    expect(screen.queryByText(t.privacy)).toBeNull()
  })

  it("ningún texto visible contiene {{", () => {
    const { container } = renderHome(lang)
    expect(container.textContent).not.toContain("{{")
  })
})

it("en inglés no aparece ningún texto de copy.es", () => {
  const { container } = renderHome("en")
  for (const s of [copy.es.heroH1a, copy.es.s1h, copy.es.faqH2]) {
    expect(container.textContent).not.toContain(s)
  }
})
