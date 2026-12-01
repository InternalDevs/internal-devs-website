"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { useForm } from "@formspree/react"
import { useLanguage } from "@/lib/i18n"
import { copy as allCopy } from "@/lib/copy"
import { useContactType, type ProjectType } from "@/lib/contact-context"
import { CONTACT_EMAIL, FORMSPREE_FORM_ID } from "@/lib/site"

const SUBJECT = "Nuevo contacto desde internaldevs.com"

type ViewState = { submitting: boolean; succeeded: boolean; failed: boolean }
type ViewProps = {
  state: ViewState
  onSubmit: (e: FormEvent<HTMLFormElement>) => unknown
  onReset: () => void
}

export function ContactForm({ formId = FORMSPREE_FORM_ID }: { formId?: string }) {
  // useForm de Formspree tira un error con el ID vacío: sin ID se usa un envío local que siempre falla.
  return formId ? <FormspreeContactForm formId={formId} /> : <UnconfiguredContactForm />
}

function FormspreeContactForm({ formId }: { formId: string }) {
  const [state, handleSubmit, reset] = useForm(formId)
  return (
    <ContactFormView
      state={{ submitting: state.submitting, succeeded: state.succeeded, failed: state.errors !== null }}
      onSubmit={handleSubmit}
      onReset={reset}
    />
  )
}

function UnconfiguredContactForm() {
  const [failed, setFailed] = useState(false)
  return (
    <ContactFormView
      state={{ submitting: false, succeeded: false, failed }}
      onSubmit={(e) => {
        e.preventDefault()
        setFailed(true)
      }}
      onReset={() => setFailed(false)}
    />
  )
}

function ContactFormView({ state, onSubmit, onReset }: ViewProps) {
  const { copy, language } = useLanguage()
  const { tipo, setTipo } = useContactType()
  const locked = useRef(false)
  const okHeading = useRef<HTMLHeadingElement>(null)
  const nameInput = useRef<HTMLInputElement>(null)
  const focusNameNext = useRef(false)

  // El formulario o el botón enfocado desaparecen al cambiar de estado: se mueve el foco para no perderlo.
  useEffect(() => {
    if (state.succeeded) {
      okHeading.current?.focus()
    } else if (focusNameNext.current) {
      focusNameNext.current = false
      nameInput.current?.focus()
    }
  }, [state.succeeded])

  // El mail siempre lleva el tipo en español, sea cual sea el idioma en que se vio la página.
  const tipoLabel = allCopy.es.tipos.find((o) => o.v === tipo)?.label ?? tipo

  if (state.succeeded) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-3 text-left">
        <div className="flex size-[52px] items-center justify-center rounded-full bg-[#163322]">
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8FE0A9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        </div>
        <h3 ref={okHeading} tabIndex={-1} className="m-0 text-[26px] outline-none">{copy.fOkH}</h3>
        <p className="m-0 max-w-[460px] text-[17px] leading-[1.55]" style={{ color: "#B8B9CC" }}>{copy.fOkP}</p>
        <button
          type="button"
          className="ghost"
          onClick={() => {
            focusNameNext.current = true
            onReset()
          }}
        >
          {copy.fAgain}
        </button>
      </div>
    )
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    // Evita un segundo envío mientras el primero no terminó (doble clic o Enter repetido).
    if (locked.current || state.submitting) {
      e.preventDefault()
      return
    }
    locked.current = true
    Promise.resolve(onSubmit(e)).finally(() => {
      locked.current = false
    })
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-[18px]">
      <input type="hidden" name="_subject" value={SUBJECT} />
      <input type="hidden" name="tipo" value={tipoLabel} />
      <input type="hidden" name="idioma" value={language} />
      <div aria-hidden="true" className="absolute left-[-10000px] h-px w-px overflow-hidden">
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <div className="two">
        <div className="fld">
          <label htmlFor="c-nombre">{copy.fName}</label>
          <input ref={nameInput} id="c-nombre" name="nombre" type="text" autoComplete="name" required placeholder={copy.fNamePh} />
        </div>
        <div className="fld">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" required placeholder={copy.fEmailPh} />
        </div>
      </div>
      <div className="two">
        <div className="fld">
          <label htmlFor="c-empresa">{copy.fCompany} <span className="opt">{copy.fOptional}</span></label>
          <input id="c-empresa" name="empresa" type="text" autoComplete="organization" placeholder={copy.fCompanyPh} />
        </div>
        <div className="fld">
          <label htmlFor="c-tipo">{copy.fType}</label>
          <select id="c-tipo" value={tipo} onChange={(e) => setTipo(e.target.value as ProjectType)}>
            {copy.tipos.map((o) => (
              <option key={o.v} value={o.v}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="fld">
        <label htmlFor="c-msg">{copy.fMsg}</label>
        <textarea id="c-msg" name="mensaje" required placeholder={copy.fMsgPh} />
      </div>
      {state.failed && (
        <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-[#7A2E40] bg-[#3A1620] px-3.5 py-3 text-left text-[15px] text-[#FFD3DC]">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF9DB0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-px flex-none"><circle cx="12" cy="12" r="9" /><path d="M12 8v5" /><path d="M12 16h.01" /></svg>
          <span>
            {copy.fErr} <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold" style={{ color: "#FFD3DC" }}>{CONTACT_EMAIL}</a>.
          </span>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3.5">
        <span className="text-sm" style={{ color: "#A3A4BC" }}>{copy.fReq}</span>
        <button type="submit" className="send btn-grad" disabled={state.submitting}>
          {state.submitting ? copy.fSending : copy.fSend}
        </button>
      </div>
    </form>
  )
}
