import { NextRequest, NextResponse } from "next/server";

const MAX_BYTES = 1.5 * 1024 * 1024; // 1.5 MB

function isPrivateOrBlockedHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    return true;
  }
  if (/^10\./.test(host)) return true;
  if (/^192\.168\./.test(host)) return true;
  if (/^169\.254\./.test(host)) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(host)) return true;
  return false;
}

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url")?.trim() ?? "";
  if (!rawUrl) {
    return NextResponse.json({ error: "URL faltante." }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return NextResponse.json({ error: "URL inválida." }, { status: 400 });
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return NextResponse.json({ error: "Protocolo no permitido." }, { status: 400 });
  }

  if (isPrivateOrBlockedHost(parsed.hostname)) {
    return NextResponse.json({ error: "Host no permitido." }, { status: 403 });
  }

  try {
    const res = await fetch(parsed.toString(), {
      signal: AbortSignal.timeout(6000),
      headers: {
        "User-Agent": "LinkedInProfileStudio/1.0",
        Accept: "image/*,*/*;q=0.8",
      },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "No se pudo descargar la imagen." },
        { status: 502 }
      );
    }

    const contentType = (res.headers.get("content-type") ?? "").split(";")[0].trim();
    if (!contentType.startsWith("image/")) {
      return NextResponse.json(
        { error: "El enlace no devolvió una imagen válida." },
        { status: 415 }
      );
    }

    const arrayBuffer = await res.arrayBuffer();
    if (arrayBuffer.byteLength > MAX_BYTES) {
      return NextResponse.json(
        { error: "La imagen es demasiado grande para guardarla localmente." },
        { status: 413 }
      );
    }

    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const dataUrl = `data:${contentType};base64,${base64}`;
    return NextResponse.json({ dataUrl });
  } catch {
    return NextResponse.json(
      { error: "Error de conexión al descargar el logo." },
      { status: 502 }
    );
  }
}
