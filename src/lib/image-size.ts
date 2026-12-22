import { closeSync, openSync, readSync } from "node:fs";
import { join } from "node:path";
import type { Img } from "@/data/case-types";

/**
 * Real pixel size of a PNG or WebP in /public, read from its header (server only).
 * Giving it to <img> reserves the space, so late images never push the text around.
 */
export function sized(img: Img): Img {
  const b = Buffer.alloc(30);
  let fd: number;
  try {
    fd = openSync(join(process.cwd(), "public", img.src), "r");
  } catch {
    return img;
  }
  readSync(fd, b, 0, 30, 0);
  closeSync(fd);

  if (b.toString("latin1", 1, 4) === "PNG") return { ...img, w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  switch (b.toString("latin1", 12, 16)) {
    case "VP8 ":
      return { ...img, w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
    case "VP8L": {
      const bits = b.readUInt32LE(21);
      return { ...img, w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
    }
    case "VP8X":
      return { ...img, w: b.readUIntLE(24, 3) + 1, h: b.readUIntLE(27, 3) + 1 };
    default:
      return img;
  }
}
