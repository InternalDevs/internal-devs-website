"use client"

import { createContext, useContext, useMemo, useState, type ReactNode } from "react"

export type ProjectType = "puntual" | "mvp" | "equipo" | "nose"

type ContactContextValue = {
  tipo: ProjectType
  setTipo: (tipo: ProjectType) => void
}

const ContactContext = createContext<ContactContextValue | undefined>(undefined)

// Comparte el tipo de proyecto elegido en las tarjetas de servicios con el formulario de #contacto.
export function ContactProvider({ children }: { children: ReactNode }) {
  const [tipo, setTipo] = useState<ProjectType>("mvp")
  const value = useMemo(() => ({ tipo, setTipo }), [tipo])
  return <ContactContext.Provider value={value}>{children}</ContactContext.Provider>
}

export function useContactType(): ContactContextValue {
  const ctx = useContext(ContactContext)
  if (!ctx) throw new Error("useContactType debe usarse dentro de ContactProvider")
  return ctx
}
