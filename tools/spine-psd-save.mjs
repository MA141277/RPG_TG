import path from "node:path";

const MAX_PNG_BYTES = 32 * 1024 * 1024;

export function resolvePsdAssetPath(workspaceRoot, relativeName) {
  const name = String(relativeName || "");
  const segments = name.replaceAll("\\", "/").split("/");
  if (!name || name.includes(":") || name.startsWith("/") || segments.some((part) => !part || part === "." || part === "..")) {
    throw new Error("Invalid PSD asset path");
  }
  if (segments.length < 2 || segments[0] !== "psd-imports" || !/^[\p{L}\p{N}_-]+\.png$/iu.test(segments.at(-1))) {
    throw new Error("PSD assets must be PNG files under psd-imports");
  }
  const root = path.resolve(workspaceRoot, "src/faxian/leg/psd-imports");
  const target = path.resolve(root, ...segments.slice(1));
  const relative = path.relative(root, target);
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) throw new Error("Invalid PSD asset path");
  return target;
}

export function validatePngBuffer(value) {
  const bytes = Buffer.isBuffer(value) ? value : Buffer.from(value);
  if (!bytes.length || bytes.length > MAX_PNG_BYTES) throw new Error("PNG asset exceeds size limit");
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (bytes.length < signature.length || !bytes.subarray(0, 8).equals(signature)) throw new Error("Invalid PNG image data");
  return bytes;
}

export const MAX_PSD_PNG_BYTES = MAX_PNG_BYTES;
import { lstat, mkdir, writeFile } from "node:fs/promises";

export async function savePsdAsset(workspaceRoot, name, value) {
  const target = resolvePsdAssetPath(workspaceRoot, name);
  const bytes = validatePngBuffer(value);
  const legRoot = path.resolve(workspaceRoot, "src/faxian/leg");
  const segments = path.relative(legRoot, path.dirname(target)).split(path.sep);
  let directory = legRoot;
  for (const segment of segments) {
    directory = path.join(directory, segment);
    try { await mkdir(directory); } catch (error) { if (error.code !== "EEXIST") throw error; }
    const stat = await lstat(directory);
    if (stat.isSymbolicLink() || !stat.isDirectory()) throw new Error("PSD asset directory cannot be a symlink");
  }
  await writeFile(target, bytes, { flag: "wx" });
}

export function createPsdAssetMiddleware(workspaceRoot) {
  return (req, res, next) => {
    const url = new URL(req.url || "/", "http://localhost");
    if (url.pathname !== "/api/spine-editor/psd-asset") return next();
    const reply = (status, body) => { res.statusCode = status; res.setHeader("Content-Type", "application/json; charset=utf-8"); res.end(JSON.stringify(body)); };
    if (req.method !== "POST") return reply(405, {error: "Method not allowed"});
    if (!/^image\/png(?:\s*;|$)/i.test(req.headers["content-type"] || "")) return reply(415, {error: "Expected PNG"});
    const chunks = []; let size = 0; let tooLarge = false;
    req.on("data", chunk => {
      size += chunk.length;
      if (size > MAX_PNG_BYTES) { tooLarge = true; chunks.length = 0; }
      else if (!tooLarge) chunks.push(chunk);
    });
    req.on("end", async () => {
      if (tooLarge) return reply(413, {error: "PNG exceeds size limit"});
      try {
        await savePsdAsset(workspaceRoot, url.searchParams.get("path"), Buffer.concat(chunks));
        reply(200, {ok: true});
      } catch (error) { reply(400, {error: error.message || "Save failed"}); }
    });
    req.on("error", () => { if (!res.headersSent) reply(400, {error: "Request failed"}); });
  };
}
