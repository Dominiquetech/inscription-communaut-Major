import { NextRequest, NextResponse } from "next/server";
import { verifierToken } from "@/lib/auth/jwt";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("session_token")?.value;

  const estRoutesAdmin = request.nextUrl.pathname.startsWith("/admin");
  const estPageLogin = request.nextUrl.pathname === "/login";

  if (estRoutesAdmin) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const session = await verifierToken(token);
    if (!session) {
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("session_token");
      return response;
    }
  }

  // Si déjà connecté, ne pas remontrer la page de login
  if (estPageLogin && token) {
    const session = await verifierToken(token);
    if (session) {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};