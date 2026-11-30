import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup, within, fireEvent } from "@testing-library/react"
import { copy } from "@/lib/copy"
import { LanguageProvider } from "@/lib/i18n"
import Home from "@/app/page"
import { Services } from "@/components/home/services"
import { ContactProvider, useContactType } from "@/lib/contact-context"

function TipoActual() {
  const { tipo } = useContactType()
  return <span data-testid="tipo">{tipo}</span>
}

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

  it("cierre: sin Calendly en toda la página, con mailto:info@internaldevs.com", () => {
    const { container } = renderHome(lang)
    expect(container.querySelector('a[href*="calendly"]')).toBeNull()
    expect(container.textContent).not.toContain("calendly")
    expect(screen.getByRole("link", { name: "info@internaldevs.com" })).toHaveAttribute("href", "mailto:info@internaldevs.com")
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument()
    expect(screen.queryByText(t.privacy)).toBeNull()
  })

  it("los links Cotizar de las tarjetas llevan a #contacto y eligen el tipo de proyecto", () => {
    localStorage.setItem("language", lang)
    render(
      <LanguageProvider>
        <ContactProvider>
          <Services />
          <TipoActual />
        </ContactProvider>
      </LanguageProvider>
    )
    expect(screen.getByTestId("tipo")).toHaveTextContent("mvp")
    ;([[t.s1cta, "puntual"], [t.s3cta, "equipo"], [t.s2cta, "mvp"]] as const).forEach(([label, tipo]) => {
      const link = screen.getByRole("link", { name: `${label} →` })
      expect(link).toHaveAttribute("href", "#contacto")
      fireEvent.click(link)
      expect(screen.getByTestId("tipo")).toHaveTextContent(tipo)
    })
  })

  it("cierre: #contacto tiene las tres frases fB1..fB3 y el formulario", () => {
    const { container } = renderHome(lang)
    const contacto = container.querySelector("#contacto") as HTMLElement
    for (const s of [t.fB1, t.fB2, t.fB3]) expect(within(contacto).getByText(s)).toBeInTheDocument()
    expect(contacto.querySelector("form")).not.toBeNull()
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
