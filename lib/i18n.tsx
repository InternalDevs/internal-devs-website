"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { copy, type Copy, type Language } from "@/lib/copy"

export type { Language }

const STORAGE_KEY = "language"

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  copy: Copy
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

function isLanguage(value: unknown): value is Language {
  return value === "es" || value === "en"
}

function detectLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLanguage(saved)) return saved
  } catch {
    // localStorage no disponible: se usa el idioma del navegador
  }
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en"
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Se arranca en "es" (igual que el HTML estático) y se corrige al montar para evitar mismatch de hidratación.
  const [language, setLanguageState] = useState<Language>("es")

  useEffect(() => {
    setLanguageState(detectLanguage())
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // sin persistencia
    }
  }, [])

  const value = useMemo(() => ({ language, setLanguage, copy: copy[language] }), [language, setLanguage])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider")
  return ctx
}
