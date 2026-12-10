import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";
import { business } from "@/config/business";

export const alt = "Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar, Delhi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: brand.ivory, padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 30, color: brand.charcoal, fontWeight: 600 }}>{business.name}</div>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.02, color: brand.charcoal, fontWeight: 800, letterSpacing: -2, maxWidth: 680 }}>
            Your smile deserves a little more love.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ display: "flex", background: brand.yellow, border: `3px solid ${brand.charcoal}`, borderRadius: 999, padding: "14px 28px", fontSize: 28, fontWeight: 700, color: brand.charcoal }}>
              {business.phone.display}
            </div>
            <div style={{ display: "flex", fontSize: 26, color: brand.muted }}>Pipal Chowk, Mohan Garden, Uttam Nagar</div>
          </div>
        </div>
        <div style={{ display: "flex", width: 330, alignItems: "center", justifyContent: "center", background: brand.cyan, borderRadius: 40 }}>
          <svg width="230" height="258" viewBox="0 0 100 112">
            <path d="M12 8H88a4 4 0 0 1 4 4V52c0 30-21 46-42 54C29 98 8 82 8 52V12a4 4 0 0 1 4-4Z" fill={brand.charcoal} />
            <path d="M31 36c0-9 8-12 13-8.5 3.6 2.4 8.4 2.4 12 0C61 24 69 27 69 36c0 10-4 16-5.2 26-1 9-3 18-7.3 18-4.6 0-3.6-14-6.5-14s-1.9 14-6.5 14C39.2 80 37.2 71 36.2 62 35 52 31 46 31 36Z" fill={brand.ivory} />
            <path d="M8 60c18 6 66 6 84 0v-6c-18 6-66 6-84 0Z" fill={brand.cyan} />
            <path d="M76 13l3 7.2 7.2 3-7.2 3L76 33.4l-3-7.2-7.2-3 7.2-3Z" fill={brand.yellow} stroke={brand.charcoal} strokeWidth="2.5" />
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
