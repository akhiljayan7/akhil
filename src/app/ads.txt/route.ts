import { NextResponse } from "next/server";
import { getPublicEnv } from "@/lib/env";
import { formatAdsTxtRecord } from "@/lib/monetisation/repository";

export async function GET() {
  const env = getPublicEnv();
  const record = formatAdsTxtRecord(env.NEXT_PUBLIC_ADSENSE_CLIENT_ID);

  if (!record) {
    return new NextResponse("# Google AdSense publisher ID not configured yet.\n", {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    });
  }

  return new NextResponse(record, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
