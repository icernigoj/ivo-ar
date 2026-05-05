import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";
import { DATA } from "@/data/resume";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${DATA.name} — Fullstack Developer & Tech Lead`;

async function loadInter(weight: 400 | 600 | 800) {
  const url = `https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.16/files/inter-latin-${weight}-normal.woff`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Font Inter ${weight} fetch failed: ${res.status}`);
  return res.arrayBuffer();
}

export default async function Image() {
  const avatarBuffer = readFileSync(
    join(process.cwd(), "public", "ivan_cernigoj.jpg")
  );
  const avatarSrc = `data:image/jpeg;base64,${avatarBuffer.toString("base64")}`;

  const [interBold, interSemibold, interRegular] = await Promise.all([
    loadInter(800),
    loadInter(600),
    loadInter(400),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0a0a0a",
          position: "relative",
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -240,
            right: -240,
            width: 700,
            height: 700,
            background:
              "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(56,189,248,0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            left: -200,
            width: 500,
            height: 500,
            background:
              "radial-gradient(circle, rgba(59,130,246,0.18) 0%, rgba(59,130,246,0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "30%",
            left: "55%",
            width: 350,
            height: 350,
            background:
              "radial-gradient(circle, rgba(34,211,238,0.14) 0%, rgba(34,211,238,0) 70%)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            padding: "56px 80px 0",
            color: "#38bdf8",
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          ivo.ar
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 64,
            padding: "16px 80px",
            flex: 1,
          }}
        >
          <img
            src={avatarSrc}
            width={300}
            height={300}
            style={{
              borderRadius: 300,
              objectFit: "cover",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 88,
                fontWeight: 800,
                color: "#fafafa",
                lineHeight: 1,
                letterSpacing: "-0.04em",
              }}
            >
              {DATA.name}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 36,
                fontWeight: 400,
                color: "#a1a1aa",
                marginTop: 24,
                lineHeight: 1.2,
              }}
            >
              Fullstack Developer & Tech Lead
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 28,
                fontWeight: 600,
                color: "#7dd3fc",
                marginTop: 28,
              }}
            >
              Co-Founder @ CondorVision
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            padding: "0 80px 56px",
            color: "#71717a",
            fontSize: 22,
            fontWeight: 500,
            gap: 18,
          }}
        >
          <div style={{ display: "flex" }}>AI</div>
          <div style={{ display: "flex" }}>·</div>
          <div style={{ display: "flex" }}>Computer Vision</div>
          <div style={{ display: "flex" }}>·</div>
          <div style={{ display: "flex" }}>Next.js</div>
          <div style={{ display: "flex" }}>·</div>
          <div style={{ display: "flex" }}>Node.js</div>
          <div style={{ display: "flex" }}>·</div>
          <div style={{ display: "flex" }}>NestJS</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: interBold, weight: 800, style: "normal" },
        { name: "Inter", data: interSemibold, weight: 600, style: "normal" },
        { name: "Inter", data: interRegular, weight: 400, style: "normal" },
      ],
    }
  );
}
