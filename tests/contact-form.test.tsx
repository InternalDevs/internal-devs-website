import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, screen, fireEvent, cleanup, within } from "@testing-library/react"
import { copy } from "@/lib/copy"
import { LanguageProvider, useLanguage } from "@/lib/i18n"
import { ContactProvider, useContactType } from "@/lib/contact-context"
import { ContactForm } from "@/components/home/contact-form"

type FsState = { submitting: boolean; succeeded: boolean; errors: unknown; result: null }
const fs = vi.hoisted(() => ({
  state: { submitting: false, succeeded: false, errors: null, result: null } as FsState,
  handleSubmit: vi.fn((e: { preventDefault: () => void }) => {
    e.preventDefault()
    return Promise.resolve()
  }),
  reset: vi.fn(),
  useForm: vi.fn(),
}))
vi.mock("@formspree/react", () => ({
  useForm: (key: string) => {
    fs.useForm(key)
    return [fs.state, fs.handleSubmit, fs.reset]
  },
}))

function LangButtons() {
  const { setLanguage } = useLanguage()
  return <button type="button" onClick={() => setLanguage("en")}>to-en</button>
}
function PickEquipo() {
  const { setTipo } = useContactType()
  return <button type="button" onClick={() => setTipo("equipo")}>pick-equipo</button>
}

function renderForm(lang: "es" | "en", formId = "abcd1234") {
  localStorage.setItem("language", lang)
  return render(
    <LanguageProvider>
      <ContactProvider>
        <LangButtons />
        <PickEquipo />
        <ContactForm formId={formId} />
      </ContactProvider>
    </LanguageProvider>
  )
}

beforeEach(() => {
  fs.state = { submitting: false, succeeded: false, errors: null, result: null }
  fs.handleSubmit.mockClear()
  fs.reset.mockClear()
  fs.useForm.mockClear()
})
afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe.each(["es", "en"] as const)("formulario de contacto (%s)", (lang) => {
  const t = copy[lang]

  it("tiene los campos con label, los obligatorios correctos y el select con los 4 tipos", () => {
    renderForm(lang)
    expect(fs.useForm).toHaveBeenCalledWith("abcd1234")
    expect(screen.getByLabelText(t.fName)).toBeRequired()
    expect(screen.getByLabelText("Email")).toBeRequired()
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email")
    expect(screen.getByLabelText(new RegExp(`^${t.fCompany}`))).not.toBeRequired()
    expect(screen.getByLabelText(t.fMsg)).toBeRequired()
    const select = screen.getByLabelText(t.fType) as HTMLSelectElement
    expect(within(select).getAllByRole("option").map((o) => o.textContent)).toEqual(t.tipos.map((x) => x.label))
    expect(select.value).toBe("mvp")
  })

  it("el select sigue al tipo elegido desde las tarjetas", () => {
    renderForm(lang)
    fireEvent.click(screen.getByText("pick-equipo"))
    expect((screen.getByLabelText(t.fType) as HTMLSelectElement).value).toBe("equipo")
  })

  it("trae el campo trampa _gotcha oculto y el _subject fijo", () => {
    const { container } = renderForm(lang)
    const gotcha = container.querySelector('input[name="_gotcha"]') as HTMLInputElement
    expect(gotcha).not.toBeNull()
    expect(gotcha).toHaveAttribute("tabindex", "-1")
    expect(gotcha).toHaveAttribute("autocomplete", "off")
    expect(gotcha.closest("[aria-hidden='true']")).not.toBeNull()
    expect(container.querySelector('input[type="hidden"][name="_subject"]')).toHaveValue("Nuevo contacto desde internaldevs.com")
  })

  it("enviar llama a handleSubmit una sola vez aunque se haga doble clic", () => {
    const { container } = renderForm(lang)
    const form = container.querySelector("form")!
    fireEvent.submit(form)
    fireEvent.submit(form)
    expect(fs.handleSubmit).toHaveBeenCalledTimes(1)
  })

  it("mientras envía, el botón dice fSending y queda deshabilitado", () => {
    fs.state = { ...fs.state, submitting: true }
    renderForm(lang)
    expect(screen.getByRole("button", { name: t.fSending })).toBeDisabled()
  })

  it("enviado: muestra fOkH con role=status y fAgain llama a reset", () => {
    fs.state = { ...fs.state, succeeded: true }
    const { container } = renderForm(lang)
    expect(screen.getByRole("status")).toHaveTextContent(t.fOkH)
    expect(container.querySelector("form")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: t.fAgain }))
    expect(fs.reset).toHaveBeenCalledTimes(1)
  })

  it("error: muestra el alert con fErr y el mailto, y no se pierde lo escrito", () => {
    const { rerender } = renderForm(lang)
    fireEvent.change(screen.getByLabelText(t.fName), { target: { value: "Ana" } })
    fs.state = { ...fs.state, errors: { getFormErrors: () => [{ message: "x" }] } }
    rerender(
      <LanguageProvider>
        <ContactProvider>
          <LangButtons />
          <PickEquipo />
          <ContactForm formId="abcd1234" />
        </ContactProvider>
      </LanguageProvider>
    )
    const alert = screen.getByRole("alert")
    expect(alert).toHaveTextContent(t.fErr)
    expect(within(alert).getByRole("link", { name: "info@internaldevs.com" })).toHaveAttribute("href", "mailto:info@internaldevs.com")
    expect(screen.getByLabelText(t.fName)).toHaveValue("Ana")
  })
})

it("cambiar de idioma con datos escritos los conserva", () => {
  renderForm("es")
  fireEvent.change(screen.getByLabelText(copy.es.fName), { target: { value: "Ana" } })
  fireEvent.change(screen.getByLabelText(copy.es.fMsg), { target: { value: "Una app" } })
  fireEvent.click(screen.getByText("to-en"))
  expect(screen.getByLabelText(copy.en.fName)).toHaveValue("Ana")
  expect(screen.getByLabelText(copy.en.fMsg)).toHaveValue("Una app")
})

it("sin ID de Formspree no llama a useForm, renderiza, y enviar muestra el error", () => {
  const { container } = renderForm("es", "")
  expect(fs.useForm).not.toHaveBeenCalled()
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.submit(container.querySelector("form")!)
  expect(screen.getByRole("alert")).toHaveTextContent(copy.es.fErr)
  expect(fs.handleSubmit).not.toHaveBeenCalled()
})

it("al enviar con éxito el foco pasa al título de confirmación", () => {
  const { rerender } = renderForm("es")
  fs.state = { ...fs.state, succeeded: true }
  rerender(
    <LanguageProvider>
      <ContactProvider>
        <LangButtons />
        <PickEquipo />
        <ContactForm formId="abcd1234" />
      </ContactProvider>
    </LanguageProvider>
  )
  expect(document.activeElement).toBe(screen.getByRole("heading", { name: copy.es.fOkH }))
})

it("al volver de enviado con fAgain el foco va al campo Nombre", () => {
  fs.state = { ...fs.state, succeeded: true }
  const { rerender } = renderForm("es")
  fs.reset.mockImplementation(() => { fs.state = { ...fs.state, succeeded: false } })
  fireEvent.click(screen.getByRole("button", { name: copy.es.fAgain }))
  rerender(
    <LanguageProvider>
      <ContactProvider>
        <LangButtons />
        <PickEquipo />
        <ContactForm formId="abcd1234" />
      </ContactProvider>
    </LanguageProvider>
  )
  expect(document.activeElement).toBe(screen.getByLabelText(copy.es.fName))
  fs.reset.mockImplementation(() => {})
})

it("el mail lleva el tipo como texto en español y el idioma de la página, aunque se vea en inglés", () => {
  const { container } = renderForm("en")
  fireEvent.click(screen.getByText("pick-equipo"))
  expect(container.querySelector('select[name]')).toBeNull()
  expect(container.querySelector('input[type="hidden"][name="tipo"]')).toHaveValue("Equipo dedicado")
  expect(container.querySelector('input[type="hidden"][name="idioma"]')).toHaveValue("en")
})
