"use client"

import type { CSSProperties } from "react"
import { useLanguage } from "@/lib/i18n"

const check = (
  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0A0B1A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12l5 5L20 7" />
  </svg>
)

const stepRow: CSSProperties = { display: "flex", alignItems: "center", gap: 14 }
const stepText: CSSProperties = { flex: 1, minWidth: 0 }
const doneDot: CSSProperties = { width: 26, height: 26, borderRadius: 999, background: "#8FE0A9", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }
const dateStyle: CSSProperties = { fontSize: 13, color: "#9C9DB6" }

export function HeroPanel() {
  const { copy: t } = useLanguage()
  return (
    <div style={{ flex: "1 1 320px", position: "relative", padding: "28px 12px 36px", boxSizing: "border-box" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "8% 4%", background: "radial-gradient(closest-side,rgba(124,109,251,.45),rgba(79,172,254,.18) 60%,transparent)", filter: "blur(30px)" }} />
      <div
        role="img"
        aria-label={t.hvAlt}
        className="hv-card"
        style={{ position: "relative", borderRadius: 24, background: "#12142A", border: "1px solid #2A2D4A", padding: "clamp(20px,3vw,28px)", boxShadow: "0 30px 60px rgba(0,0,0,.45)", display: "flex", flexDirection: "column", gap: 20 }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", color: "#A99FFF" }}>{t.hvTag}</div>
            <div className="font-display" style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>{t.hvTitle}</div>
          </div>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#163322", color: "#8FE0A9", fontSize: 13, fontWeight: 600, padding: "6px 12px", borderRadius: 999 }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: "#8FE0A9" }} />
            {t.hvStatus}
          </span>
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#B8B9CC", marginBottom: 8 }}>
            <span>{t.hvWeek}</span>
            <span>60%</span>
          </div>
          <div style={{ height: 8, borderRadius: 999, background: "#24264A", overflow: "hidden" }}>
            <div className="hv-bar" data-testid="hv-bar" style={{ width: "60%", height: "100%", borderRadius: 999, background: "linear-gradient(90deg,#4FACFE,#7C6DFB,#C56CF0)" }} />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="hv-step" data-testid="hv-step" style={{ ...stepRow, animationDelay: "0.65s" }}>
            <span style={doneDot}>{check}</span>
            <div style={stepText}><div style={{ fontSize: 15, fontWeight: 600, color: "#F2F2F7" }}>{t.hvS1}</div><div style={dateStyle}>{t.hvS1d}</div></div>
          </div>
          <div className="hv-step" data-testid="hv-step" style={{ ...stepRow, animationDelay: "0.95s" }}>
            <span style={doneDot}>{check}</span>
            <div style={stepText}><div style={{ fontSize: 15, fontWeight: 600, color: "#F2F2F7" }}>{t.hvS2}</div><div style={dateStyle}>{t.hvS2d}</div></div>
          </div>
          <div className="hv-step" data-testid="hv-step" style={{ ...stepRow, animationDelay: "1.25s" }}>
            <span className="hv-pulse" style={{ ...doneDot, background: "linear-gradient(135deg,#4FACFE,#C56CF0)" }}>
              <span style={{ width: 8, height: 8, borderRadius: 999, background: "#0A0B1A" }} />
            </span>
            <div style={stepText}><div style={{ fontSize: 15, fontWeight: 600, color: "#F2F2F7" }}>{t.hvS3}</div><div style={dateStyle}>{t.hvS3d}</div></div>
          </div>
          <div className="hv-step" data-testid="hv-step" style={{ ...stepRow, animationDelay: "1.55s" }}>
            <span style={{ width: 26, height: 26, borderRadius: 999, border: "2px solid #3A3D5C", boxSizing: "border-box", flex: "none" }} />
            <div style={stepText}><div style={{ fontSize: 15, fontWeight: 600, color: "#9C9DB6" }}>{t.hvS4}</div><div style={dateStyle}>{t.hvS4d}</div></div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", borderTop: "1px solid #2A2D4A", paddingTop: 18 }}>
          <div style={{ flex: "1 1 120px" }}>
            <div style={{ fontSize: 12, color: "#9C9DB6" }}>{t.hvPrice}</div>
            <div className="font-display" style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>{t.hvPriceVal}</div>
          </div>
          <div style={{ flex: "1 1 120px" }}>
            <div style={{ fontSize: 12, color: "#9C9DB6" }}>{t.hvDate}</div>
            <div className="font-display" style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>{t.hvDateVal}</div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="hv-float" style={{ position: "absolute", top: 0, right: 0, display: "inline-flex", alignItems: "center", gap: 8, background: "#F2F2F7", color: "#0A0B1A", fontSize: 13, fontWeight: 600, padding: "9px 14px", borderRadius: 999, boxShadow: "0 10px 24px rgba(0,0,0,.35)" }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /><path d="M9 12l2 2 4-4" /></svg>
        {t.hvChip1}
      </div>
      <div aria-hidden="true" className="hv-float hv-float2" style={{ position: "absolute", bottom: 4, left: 0, display: "inline-flex", alignItems: "center", gap: 8, background: "#1A1C38", color: "#F2F2F7", border: "1px solid #3A3D5C", fontSize: 13, fontWeight: 600, padding: "9px 14px", borderRadius: 999, boxShadow: "0 10px 24px rgba(0,0,0,.35)" }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A99FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9" /><path d="M21 3v6h-6" /></svg>
        {t.hvChip2}
      </div>
    </div>
  )
}
