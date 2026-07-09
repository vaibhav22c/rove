import { put } from "@vercel/blob";
import React from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import { OfferLetterTemplate } from "@/components/documents/offer-template";
import { NDATemplate } from "@/components/documents/nda-template";

type DocumentFormData = {
  candidateName: string;
  roleTitle: string;
  currency: string;
  salary: string;
  startDate: string;
  manager: string;
  location: string;
};

export async function generateDocumentPdf(
  type: "offer" | "nda",
  data: DocumentFormData
): Promise<{ url: string; fileName: string }> {
  let pdfBuffer: Buffer;
  let fileName: string;

  if (type === "offer") {
    const element = React.createElement(OfferLetterTemplate, {
      candidateName: data.candidateName,
      roleTitle: data.roleTitle,
      currency: data.currency,
      salary: data.salary,
      startDate: data.startDate,
      manager: data.manager,
      location: data.location,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    pdfBuffer = await renderToBuffer(element as any);
    fileName = `offer-letter-${data.candidateName.replace(/\s+/g, "-").toLowerCase()}-${Date.now()}.pdf`;
  } else {
    const element = React.createElement(NDATemplate, {
      candidateName: data.candidateName,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    pdfBuffer = await renderToBuffer(element as any);
    fileName = `nda-${data.candidateName.replace(/\s+/g, "-").toLowerCase()}-${Date.now()}.pdf`;
  }

  const blob = await put(`documents/${fileName}`, pdfBuffer, {
    access: "public",
    contentType: "application/pdf",
  });

  return { url: blob.url, fileName };
}
