import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { createJournalEntry, getEntriesForUser, type MovieJournalStatus } from "@/lib/journal";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const entries = await getEntriesForUser(session.id);
  return NextResponse.json({ entries });
}

export async function POST(request: Request) {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    title?: string;
    year?: string;
    language?: string;
    watchedOn?: string;
    rating?: number | string | null;
    review?: string;
    status?: MovieJournalStatus;
  };

  try {
    const entry = await createJournalEntry({
      userId: session.id,
      title: body.title ?? "",
      year: body.year ?? "",
      language: body.language ?? "",
      watchedOn: body.watchedOn ?? "",
      rating: body.rating === "" ? null : Number(body.rating),
      review: body.review ?? "",
      status: body.status ?? "watched",
    });

    revalidatePath("/");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/journal");
    revalidatePath("/dashboard/recommendations");
    return NextResponse.json({ entry }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save movie entry.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
