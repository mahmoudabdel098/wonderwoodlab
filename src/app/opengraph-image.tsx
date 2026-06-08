import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "Wonder Wood Lab — Tavoli artigianali in legno e resina";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadGoogleFont(query: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${query}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const m = css.match(/src: url\((https:\/\/[^)]+)\)/);
    if (!m) return null;
    return await (await fetch(m[1])).arrayBuffer();
  } catch {
    return null;
  }
}

export default async function OGImage() {
  const bgBuf = await readFile(
    join(process.cwd(), "public/images/tavolo-4.jpg")
  );
  const bgSrc = `data:image/jpeg;base64,${bgBuf.toString("base64")}`;

  const headlineText = "Il tavolo non è un mobile. È il centro di casa. Wonder Wood Lab Atelier artigianale";

  const [fontRegular, fontItalic] = await Promise.all([
    loadGoogleFont("Cormorant+Garamond:wght@600", headlineText),
    loadGoogleFont("Cormorant+Garamond:ital,wght@1,600", headlineText),
  ]);

  const fonts = [
    ...(fontRegular
      ? [{ name: "Cormorant", data: fontRegular, style: "normal" as const, weight: 600 as const }]
      : []),
    ...(fontItalic
      ? [{ name: "Cormorant", data: fontItalic, style: "italic" as const, weight: 600 as const }]
      : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0e0b08",
          fontFamily: "Cormorant, Georgia, serif",
        }}
      >
        {/* Foto di sfondo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgSrc}
          width={1200}
          height={630}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: 1200,
            height: 630,
            objectFit: "cover",
            objectPosition: "60% center",
          }}
        />

        {/* Gradiente scuro a sinistra per leggibilità */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "linear-gradient(90deg, #0e0b08 0%, rgba(14,11,8,0.92) 38%, rgba(14,11,8,0.45) 72%, rgba(14,11,8,0.2) 100%)",
          }}
        />

        {/* Glow oro in alto a destra */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "radial-gradient(ellipse at top right, rgba(201,162,106,0.28), transparent 55%)",
          }}
        />

        {/* Contenuto */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "60px 70px",
            width: "100%",
            height: "100%",
            color: "#f4ece1",
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(201,162,106,0.4)",
              background: "rgba(201,162,106,0.08)",
              color: "#c9a26a",
              fontSize: 18,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              alignSelf: "flex-start",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: "#c9a26a",
              }}
            />
            Atelier artigianale
          </div>

          {/* Titolo */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: 920,
            }}
          >
            <div
              style={{
                fontSize: 92,
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
                color: "#f4ece1",
                fontWeight: 600,
              }}
            >
              Il tavolo non è un mobile.
            </div>
            <div
              style={{
                fontSize: 92,
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
                color: "#c9a26a",
                fontStyle: "italic",
                fontWeight: 600,
                marginTop: 4,
              }}
            >
              È il centro di casa.
            </div>
          </div>

          {/* Brand footer */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                fontSize: 36,
                color: "#f4ece1",
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 999,
                  border: "1px solid rgba(201,162,106,0.4)",
                  background: "rgba(201,162,106,0.15)",
                  color: "#c9a26a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 32,
                }}
              >
                W
              </div>
              <div style={{ display: "flex" }}>
                Wonder Wood
                <span style={{ color: "#c9a26a", marginLeft: 12 }}>Lab</span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 18,
                color: "rgba(244,236,225,0.6)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              wonderwoodlab.it
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.length > 0 ? fonts : undefined,
    }
  );
}
