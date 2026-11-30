export class JsonBodyError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

export async function readLimitedJson(
  request: Request,
  maxBytes: number,
): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    throw new JsonBodyError("A JSON request body is required.", 415);
  }

  const declaredLength = request.headers.get("content-length");
  if (declaredLength && Number(declaredLength) > maxBytes) {
    throw new JsonBodyError("The request body is too large.", 413);
  }

  const reader = request.body?.getReader();
  if (!reader) throw new JsonBodyError("A request body is required.", 400);

  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => undefined);
      throw new JsonBodyError("The request body is too large.", 413);
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new JsonBodyError("The request body must contain valid JSON.", 400);
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new JsonBodyError("A JSON object is required.", 400);
  }
  return parsed as Record<string, unknown>;
}
