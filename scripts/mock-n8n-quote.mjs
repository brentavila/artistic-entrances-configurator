/**
 * Local n8n stand-in. Captures the quote webhook FormData and never talks to
 * production n8n, Meta, or Google. Usage:
 *
 *   node scripts/mock-n8n-quote.mjs [port] [out.json]
 */
import { createServer } from "node:http";
import { writeFileSync } from "node:fs";

const port = Number(process.argv[2] || process.env.MOCK_N8N_PORT || 4010);
const outFile = process.argv[3] || process.env.MOCK_N8N_OUT || "/tmp/mock-n8n-quote.json";

function parseMultipart(buffer, contentType) {
  const match = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType);
  const boundary = match?.[1] || match?.[2];
  if (!boundary) return {};
  const text = buffer.toString("latin1");
  const fields = {};
  for (const part of text.split(`--${boundary}`)) {
    const headerEnd = part.indexOf("\r\n\r\n");
    if (headerEnd === -1) continue;
    const headers = part.slice(0, headerEnd);
    const name = /name="([^"]+)"/.exec(headers)?.[1];
    if (!name || /filename="/i.test(headers)) continue;
    let value = part.slice(headerEnd + 4);
    if (value.endsWith("\r\n")) value = value.slice(0, -2);
    fields[name] = value.slice(0, 2000);
  }
  return fields;
}

const server = createServer(async (req, res) => {
  if (req.method !== "POST") {
    res.writeHead(404);
    res.end();
    return;
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks);
  const contentType = req.headers["content-type"] || "";
  const fields = contentType.includes("multipart/form-data")
    ? parseMultipart(raw, contentType)
    : Object.fromEntries(new URLSearchParams(raw.toString("utf8")));
  const payload = {
    receivedAt: new Date().toISOString(),
    path: req.url,
    contentType,
    byteLength: raw.length,
    fieldNames: Object.keys(fields).sort(),
    fields,
  };
  writeFileSync(outFile, JSON.stringify(payload, null, 2));
  console.log(`[mock-n8n] ${payload.fieldNames.length} fields -> ${outFile}`);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: true, mock: true }));
});

server.listen(port, "127.0.0.1", () => {
  console.log(`[mock-n8n] http://127.0.0.1:${port}/  writing ${outFile}`);
});
