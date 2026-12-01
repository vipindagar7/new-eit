import { appendFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

/**
 * STANDALONE EDITION: form entries are saved on the server's disk, one JSON line per entry, in
 * ./submissions/<form>.jsonl (uploaded files go in ./submissions/files). Open those files to read
 * what people sent. Needs a server with a writable disk (your own VPS or `npm run start`); on
 * read-only hosting such as Vercel, swap this for an email or database call.
 */
const DIR = path.join(process.cwd(), "submissions");

export async function saveSubmission(form: string, data: Record<string, unknown>, file?: File): Promise<void> {
  await mkdir(path.join(DIR, "files"), { recursive: true });
  const id = randomUUID();
  let fileName: string | undefined;
  if (file && file.size > 0) {
    const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-80);
    fileName = `${id}-${safe}`;
    await writeFile(path.join(DIR, "files", fileName), Buffer.from(await file.arrayBuffer()));
  }
  const line = JSON.stringify({ id, form, at: new Date().toISOString(), ...data, ...(fileName ? { file: fileName } : {}) });
  await appendFile(path.join(DIR, `${form.replace(/[^a-z]/g, "")}.jsonl`), line + "\n");
}
