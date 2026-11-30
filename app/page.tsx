import { Header } from "@/components/home/header"
import { Hero } from "@/components/home/hero"
import { TrustStrip } from "@/components/home/trust-strip"
import { Problem } from "@/components/home/problem"
import { Services } from "@/components/home/services"
import { Why } from "@/components/home/why"
import { DataPromise } from "@/components/home/data-promise"
import { Process } from "@/components/home/process"
import { CaseStudy } from "@/components/home/case-study"
import { Faq } from "@/components/home/faq"
import { Closing } from "@/components/home/closing"

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      <Header />
      <Hero />
      <TrustStrip />
      <Problem />
      <Services />
      <Why />
      <DataPromise />
      <Process />
      <CaseStudy />
      <Faq />
      <Closing />
    </main>
  )
}
