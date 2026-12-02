import { revalidatePath, revalidateTag } from "next/cache";

/** Called by the admin portal after a post is published, edited or deleted. */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag("blog", { expire: 0 });
  revalidatePath("/blog", "layout");
  return Response.json({ ok: true });
}
