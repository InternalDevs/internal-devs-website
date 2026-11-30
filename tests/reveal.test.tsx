import { describe, it, expect, afterEach, vi } from "vitest"
import { render, screen, cleanup, act } from "@testing-library/react"
import { ScrollReveal } from "@/components/scroll-reveal"

let callback: IntersectionObserverCallback | null = null

function mockObserver() {
  callback = null
  class FakeIO {
    constructor(cb: IntersectionObserverCallback) {
      callback = cb
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("IntersectionObserver", FakeIO)
}

function mockMatchMedia(reduce: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduce && query.includes("prefers-reduced-motion"),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    onchange: null,
    dispatchEvent: () => false,
  }))
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("ScrollReveal", () => {
  it("agrega 'revealed' cuando el IntersectionObserver reporta intersección", () => {
    mockMatchMedia(false)
    mockObserver()
    render(<ScrollReveal><p>contenido</p></ScrollReveal>)
    const box = screen.getByText("contenido").parentElement!
    expect(box.classList.contains("revealed")).toBe(false)
    act(() => {
      callback!([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver)
    })
    expect(box.classList.contains("revealed")).toBe(true)
  })

  it("con prefers-reduced-motion el contenido es visible sin esperar", () => {
    mockMatchMedia(true)
    mockObserver()
    render(<ScrollReveal><p>contenido</p></ScrollReveal>)
    const box = screen.getByText("contenido").parentElement!
    expect(box.classList.contains("revealed")).toBe(true)
  })
})
