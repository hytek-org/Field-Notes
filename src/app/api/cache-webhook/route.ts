import { revalidateTag } from "next/cache";

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const authorization = request.headers.get("authorization");

  if (!secret || authorization !== `Bearer ${secret}`) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401 },
    );
  }

  revalidateTag("blog-posts", "max");

  return Response.json({ revalidated: true });
}
