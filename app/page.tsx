import { Header } from "@/components/home/header"
import { Hero } from "@/components/home/hero"
import { TrustStrip } from "@/components/home/trust-strip"

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      <Header />
      <Hero />
      <TrustStrip />
    </main>
  )
}
