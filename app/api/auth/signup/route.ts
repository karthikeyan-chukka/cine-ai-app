import { NextResponse } from "next/server";
import { createUser, setSession } from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    password?: string;
  };

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const password = body.password ?? "";

  if (!name || !email || password.length < 8) {
    return NextResponse.json(
      {
        error:
          "Please provide a name, a valid email, and a password with 8+ characters.",
      },
      { status: 400 },
    );
  }

  try {
    const user = await createUser({ name, email, password });
    await setSession(user);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not create account.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
