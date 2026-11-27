import { highlightFile } from "../../lib/highlight";
import { ALL_SOURCE_FILES } from "../../lib/sources";
import type { SourceBundle } from "../../lib/source-types";

// Built once, at build time, into a static file. The browser asks for it the
// first time someone flips a section to Source.
export const dynamic = "force-static";

export async function GET() {
  const entries = await Promise.all(ALL_SOURCE_FILES.map(async (path) => [path, await highlightFile(path)] as const));
  const bundle: SourceBundle = { files: Object.fromEntries(entries) };
  return Response.json(bundle);
}
