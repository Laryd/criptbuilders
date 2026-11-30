import { NextResponse, type NextRequest } from "next/server";
import { COUNTRY_COOKIE } from "@/lib/money";

// Passes the visitor's country (from the host's IP geolocation header) to the
// browser so prices can show in the local currency on static pages.
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const country =
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    request.headers.get("x-country-code");

  if (country && request.cookies.get(COUNTRY_COOKIE)?.value !== country) {
    response.cookies.set(COUNTRY_COOKIE, country, { path: "/", maxAge: 60 * 60 * 24, sameSite: "lax" });
  }
  return response;
}

export const config = {
  matcher: ["/((?!api|admin|brand|media|_next/static|_next/image|.*\\..*).*)"],
};
