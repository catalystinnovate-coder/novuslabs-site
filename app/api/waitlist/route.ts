import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || typeof email !== "string") {
      return Response.json({ error: "Valid email is required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json({ error: "Invalid email address" }, { status: 400 });
    }

    console.log(`[Waitlist] New signup: ${email} — ${new Date().toISOString()}`);

    return Response.json({ success: true, message: "Added to waitlist" });
  } catch {
    return Response.json({ error: "Failed to process request" }, { status: 500 });
  }
}
