import { LINKEDIN_URL } from "@/lib/site"

export function Footer() {
  return (
    <div className="bg-[#0A0B1A] text-[#F2F2F7]">
      <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-[#22243A] py-7 text-sm" style={{ color: "#9C9DB6" }}>
        <div className="flex items-center gap-2.5">
          <img src="/icon.svg" alt="" width={24} height={24} className="size-6" />
          <span>© 2026 InternalDevs · [Ciudad, Estado]</span>
        </div>
        <div className="flex flex-wrap gap-5">
          <a href={LINKEDIN_URL} style={{ color: "#B8B9CC" }}>LinkedIn</a>
        </div>
      </footer>
    </div>
  )
}
