import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { MONOGRAM_PATH } from "@/components/monogram";
import { profile } from "@/content/profile";
import { SHARE_IMAGE_SIZE } from "./metadata";

/**
 * Share-preview images (the picture shown when a link is pasted into chat or
 * social apps). They are drawn at build time from the same content files as
 * the pages, so they never drift from what the site says.
 */

type Cell = {
  /** Small monospace label. */
  label: string;
  /** Main line. */
  value: string;
  /** Optional second line. */
  note?: string;
};

export type ShareImageContent = {
  /** Small label at the top right, e.g. "Portfolio" or "Case study 01". */
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Up to three cells along the bottom. */
  cells: Cell[];
  /** Show the owner's name beside the monogram (used when the title is not the name). */
  showName?: boolean;
};

const color = {
  paper: "#fff9ed",
  raised: "#fefdfb",
  ink: "#16150f",
  soft: "#48546a",
  faint: "#526079",
  accent: "#234bb7",
};

const fontDir = path.join(process.cwd(), "src", "assets", "fonts", "og");

async function loadFonts() {
  const [regular, semibold, mono] = await Promise.all([
    readFile(path.join(fontDir, "InstrumentSans-Regular.woff")),
    readFile(path.join(fontDir, "InstrumentSans-SemiBold.woff")),
    readFile(path.join(fontDir, "IBMPlexMono-Regular.woff")),
  ]);
  return [
    { name: "Instrument Sans", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Instrument Sans", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "IBM Plex Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

/** The image renderer has no glyph for invisible joiners; drop them. */
function plain(text: string): string {
  return text.replace(/\u2060/g, "");
}

export async function shareImage({ eyebrow, title, subtitle, cells, showName = false }: ShareImageContent) {
  const caption = {
    fontFamily: "IBM Plex Mono",
    fontSize: 19,
    letterSpacing: 1.6,
    textTransform: "uppercase" as const,
    color: color.faint,
  };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          backgroundColor: color.paper,
          color: color.ink,
          fontFamily: "Instrument Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <svg width="56" height="56" viewBox="0 0 32 32">
              <rect width="32" height="32" rx="2" fill={color.accent} />
              <path d={MONOGRAM_PATH} fill={color.raised} />
            </svg>
            {showName ? <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: -0.6 }}>{profile.name}</div> : null}
          </div>
          <div style={caption}>{plain(eyebrow)}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, fontWeight: 600, letterSpacing: -4.6, lineHeight: 1 }}>{plain(title)}</div>
          <div style={{ marginTop: 20, fontSize: 38, letterSpacing: -0.8, color: color.soft }}>{plain(subtitle)}</div>
        </div>

        <div style={{ display: "flex", gap: 48, borderTop: `2px solid ${color.ink}`, paddingTop: 26 }}>
          {cells.slice(0, 3).map((cell) => (
            <div key={cell.label + cell.value} style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={caption}>{plain(cell.label)}</div>
              <div style={{ marginTop: 10, fontSize: 34, fontWeight: 600, letterSpacing: -0.9, lineHeight: 1.15 }}>
                {plain(cell.value)}
              </div>
              {cell.note ? (
                <div style={{ marginTop: 6, fontSize: 23, color: color.soft, lineHeight: 1.25 }}>{plain(cell.note)}</div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...SHARE_IMAGE_SIZE, fonts: await loadFonts() },
  );
}
