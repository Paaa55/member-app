import { NextRequest, NextResponse } from "next/server";

interface CspViolationPayload {
  "csp-report"?: {
    "document-uri"?: string;
    "violated-directive"?: string;
    "effective-directive"?: string;
    "blocked-uri"?: string;
    "source-file"?: string;
    "line-number"?: number;
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CspViolationPayload;
    const report = body?.["csp-report"];

    if (report) {
      console.warn("[CSP Violation]", {
        documentUri: report["document-uri"],
        directive: report["effective-directive"] || report["violated-directive"],
        blockedUri: report["blocked-uri"],
        sourceFile: report["source-file"],
        lineNumber: report["line-number"],
      });
    }
  } catch {
    // Ignore malformed report payloads
  }

  return new NextResponse(null, { status: 204 });
}
