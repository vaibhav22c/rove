import { NextResponse } from "next/server";
import { generateDocumentPdf } from "@/lib/generate-document";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, candidateName, roleTitle, currency, salary, startDate, manager, location } = body;

    if (type !== "offer" && type !== "nda") {
      return NextResponse.json({ error: "Invalid document type" }, { status: 400 });
    }

    const result = await generateDocumentPdf(type, {
      candidateName,
      roleTitle,
      currency,
      salary,
      startDate,
      manager,
      location,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("PDF generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate document" },
      { status: 500 }
    );
  }
}
