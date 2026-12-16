import { NextResponse } from "next/server";
import {
  normalizeVacancySearchParams,
  searchVacancies,
} from "@/lib/careers/vacancies-repository";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawParams: Record<string, string> = {};
  searchParams.forEach((value, key) => {
    rawParams[key] = value;
  });

  const normalized = normalizeVacancySearchParams(rawParams);

  try {
    const result = await searchVacancies(normalized);
    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Failed to query vacancies",
      },
      { status: 500 }
    );
  }
}
