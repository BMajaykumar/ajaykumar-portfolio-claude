import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { identity } from "@/content";

export const alt = `${identity.name} — GenAI & Full-Stack Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const clash = await readFile(
    join(process.cwd(), "src/fonts/ClashDisplay-700.ttf"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#060909",
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(62,240,140,0.10) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(123,216,255,0.08) 0%, transparent 40%), radial-gradient(circle, rgba(62,240,140,0.18) 1.5px, transparent 2px)",
          backgroundSize: "100% 100%, 100% 100%, 34px 34px",
          color: "#e8f0ec",
          fontFamily: "Clash",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#94a9a1",
            letterSpacing: 4,
          }}
        >
          <span>B M</span>
          <span style={{ color: "#3ef08c" }}>retrieval live_</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 128,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1,
            }}
          >
            AJAYKUMAR
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              color: "#3ef08c",
              letterSpacing: 1,
            }}
          >
            GenAI Developer · Full Stack Developer · AI Agent Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#94a9a1",
          }}
        >
          <span>AI agents · RAG pipelines · full-stack products</span>
          <span>github.com/BMajaykumar</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Clash", data: clash, style: "normal", weight: 700 }],
    },
  );
}
