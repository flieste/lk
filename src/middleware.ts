import { NextRequest, NextResponse } from "next/server";

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function unauthorizedResponse(): NextResponse {
  return new NextResponse("Acceso restringido. Ingresá tus credenciales.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Perfil Privado", charset="UTF-8"',
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export function middleware(request: NextRequest) {
  const expectedUser = process.env.SITE_USER;
  const expectedPassword = process.env.SITE_PASSWORD;

  // Si las credenciales no están configuradas en el entorno, bloquear por seguridad
  if (!expectedUser || !expectedPassword) {
    return unauthorizedResponse();
  }

  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Basic ")) {
    return unauthorizedResponse();
  }

  try {
    const base64Credentials = authHeader.slice(6).trim();
    const decoded = atob(base64Credentials);
    const separatorIndex = decoded.indexOf(":");
    if (separatorIndex === -1) {
      return unauthorizedResponse();
    }

    const user = decoded.slice(0, separatorIndex);
    const password = decoded.slice(separatorIndex + 1);

    if (safeEqual(user, expectedUser) && safeEqual(password, expectedPassword)) {
      const response = NextResponse.next();
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
      return response;
    }
  } catch {
    return unauthorizedResponse();
  }

  return unauthorizedResponse();
}

export const config = {
  // Protege toda la app; deja accesible robots.txt para que los buscadores lean Disallow: /
  matcher: ["/((?!robots\\.txt$).*)"],
};
