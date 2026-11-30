"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  threshold?: number
}

/** Los hijos directos suben y aparecen al entrar en pantalla (ver `.scroll-reveal` en globals.css). */
export function ScrollReveal({ children, className, threshold = 0.1 }: ScrollRevealProps) {
  const { ref, isRevealed } = useScrollReveal<HTMLDivElement>(threshold)
  return (
    <div ref={ref} className={cn("scroll-reveal", isRevealed && "revealed", className)}>
      {children}
    </div>
  )
}
