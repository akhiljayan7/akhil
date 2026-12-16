import { NextResponse } from "next/server";
import { getPublishedVacancyBySlug } from "@/lib/careers/vacancies-repository";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const vacancy = await getPublishedVacancyBySlug(slug);

  if (!vacancy) {
    return NextResponse.json({ error: "Vacancy not found" }, { status: 404 });
  }

  return NextResponse.json(
    { vacancy },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
