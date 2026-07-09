"use server";

import { connectDB } from "@/lib/db";
import { Candidate } from "@/models/Candidate";
import { DocumentModel } from "@/models/Document";
import { TimelineEvent } from "@/models/TimelineEvent";
import { generateOfferSchema } from "@/lib/validations";
import { generateDocumentPdf } from "@/lib/generate-document";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function generateOfferDocuments(formData: {
  candidateId: string;
  roleTitle: string;
  currency: string;
  salary: string;
  startDate: string;
  manager: string;
  location: string;
}) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const validated = generateOfferSchema.parse(formData);
  await connectDB();

  const candidate = await Candidate.findById(validated.candidateId);
  if (!candidate) throw new Error("Candidate not found");

  const allowedStatuses = ["Interview Scheduled", "Offer Sent"];
  if (!allowedStatuses.includes(candidate.status)) {
    throw new Error("Candidate must be in Interview Scheduled status or later");
  }

  const formSnapshot = {
    roleTitle: validated.roleTitle,
    currency: validated.currency,
    salary: validated.salary,
    startDate: validated.startDate,
    manager: validated.manager,
    location: validated.location,
  };

  const documentData = {
    candidateName: candidate.name,
    ...formSnapshot,
  };

  const { url: offerUrl } = await generateDocumentPdf("offer", documentData);
  const { url: ndaUrl } = await generateDocumentPdf("nda", documentData);

  await DocumentModel.create({
    candidateId: candidate._id,
    type: "Offer",
    blobUrl: offerUrl,
    formSnapshot,
  });

  await DocumentModel.create({
    candidateId: candidate._id,
    type: "NDA",
    blobUrl: ndaUrl,
    formSnapshot,
  });

  candidate.status = "Offer Sent";
  await candidate.save();

  await TimelineEvent.create({
    candidateId: candidate._id,
    type: "offer_generated",
    payload: { ...formSnapshot, generatedBy: session.user?.name },
  });

  revalidatePath(`/candidates/${validated.candidateId}`);
  revalidatePath("/dashboard");

  return { success: true };
}
