import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogImageSize = { width: 1200, height: 630 };

export async function loadLogoDataUri(): Promise<string> {
  const logoData = await readFile(join(process.cwd(), "public/logo.jpeg"), "base64");
  return `data:image/jpeg;base64,${logoData}`;
}

/**
 * Shared JSX used by both opengraph-image and twitter-image routes so the
 * two file conventions stay in sync without duplicating the layout.
 * Must stay a plain (non-async) function — satori renders this synchronously.
 */
export function OgImageContent({ logoSrc, subtitle }: { logoSrc: string; subtitle: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0f1f4a 0%, #1d4ed8 100%)",
      }}
    >
      <div
        style={{
          display: "flex",
          width: 220,
          height: 220,
          borderRadius: 32,
          background: "#ffffff",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 36,
          boxShadow: "0 10px 40px rgba(0,0,0,0.35)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={190} height={190} alt="" style={{ objectFit: "contain" }} />
      </div>
      <div style={{ display: "flex", fontSize: 68, fontWeight: 900, color: "#ffffff" }}>
        North Maritime
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 30,
          color: "#facc15",
          marginTop: 18,
          fontWeight: 700,
          textAlign: "center",
        }}
      >
        {subtitle}
      </div>
    </div>
  );
}
