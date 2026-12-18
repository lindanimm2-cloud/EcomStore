import { NextResponse } from "next/server";
import {
  DEMO_ACCESS_CODE_HASH,
  DEMO_ACCESS_COOKIE,
  DEMO_ACCESS_TOKEN,
  hashAccessCode,
} from "@/lib/demo-access";

interface AccessRequest {
  code?: unknown;
}

export async function POST(request: Request) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return NextResponse.json({ error: "Request not allowed." }, { status: 403 });
  }

  let body: AccessRequest;
  try {
    body = (await request.json()) as AccessRequest;
  } catch {
    return NextResponse.json({ error: "Enter a valid access code." }, { status: 400 });
  }

  const code = typeof body.code === "string" ? body.code.trim() : "";
  const codeHash = await hashAccessCode(code);

  if (codeHash !== DEMO_ACCESS_CODE_HASH) {
    return NextResponse.json(
      { error: "That access code is not valid. Please contact the developer." },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(DEMO_ACCESS_COOKIE, DEMO_ACCESS_TOKEN, {
    httpOnly: true,
    maxAge: 60 * 60 * 8,
    path: "/",
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });

  return response;
}
