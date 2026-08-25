/**
 * Rasterizes a word with the site's display face and samples it into 2D
 * points (world units, z=0 plane). The particle system uses these as
 * formation targets — meaning emerging from noise.
 */
export async function sampleWord(
  word: string,
  worldWidth: number,
  yCenter: number,
): Promise<Float32Array> {
  // next/font generates a hashed family name — resolve it from a probe node.
  const probe = document.createElement("span");
  probe.style.cssText =
    "position:absolute;visibility:hidden;font-family:var(--font-clash),sans-serif";
  document.body.appendChild(probe);
  const family = getComputedStyle(probe).fontFamily || "sans-serif";
  document.body.removeChild(probe);

  const first = family.split(",")[0].trim();
  try {
    await document.fonts.load(`700 200px ${first}`, word);
  } catch {
    /* fall through — sampling still works with the fallback face */
  }
  await document.fonts.ready;

  const fontPx = 200;
  const cv = document.createElement("canvas");
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2d context unavailable");

  ctx.font = `700 ${fontPx}px ${family}`;
  const metrics = ctx.measureText(word);
  const w = Math.ceil(metrics.width) + 40;
  const h = Math.ceil(fontPx * 1.3);
  cv.width = w;
  cv.height = h;
  // Canvas state resets after resize — set the font again.
  ctx.font = `700 ${fontPx}px ${family}`;
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff";
  ctx.fillText(word, 20, h / 2);

  const img = ctx.getImageData(0, 0, w, h).data;
  const step = 2;
  const scale = worldWidth / w;
  const out: number[] = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      if (img[(y * w + x) * 4 + 3] > 128) {
        out.push((x - w / 2) * scale, -(y - h / 2) * scale + yCenter);
      }
    }
  }
  return new Float32Array(out);
}
