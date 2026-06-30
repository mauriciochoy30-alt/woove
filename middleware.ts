import { NextRequest, NextResponse } from "next/server"

const ES_COUNTRIES = [
  "MX","CO","AR","PE","VE","CL","EC","GT","CU","BO",
  "DO","HN","PY","SV","NI","CR","PA","UY","GQ","PR","ES",
]

export function middleware(req: NextRequest) {
  if (req.cookies.get("wv-lang")) return NextResponse.next()

  const country =
    req.geo?.country ??
    req.headers.get("x-vercel-ip-country") ??
    ""

  const lang = ES_COUNTRIES.includes(country) ? "es" : "en"

  const res = NextResponse.next()
  res.cookies.set("wv-lang", lang, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
  })
  return res
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\..*).*)"],
}
