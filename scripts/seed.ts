import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "MONGODB_URI is not set. Add it to .env.local (see .env.example)."
  );
}

async function seed() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(MONGODB_URI as string);
  console.log("Connected.");

  const db = mongoose.connection.db!;

  // Clear existing data
  const collections = ["users", "jobs", "candidates", "magiclinktokens", "interviews", "documents", "timelineevents"];
  for (const col of collections) {
    try {
      await db.collection(col).drop();
    } catch {
      // collection might not exist
    }
  }
  console.log("Cleared existing data.");

  // 1. Create HR user
  const passwordHash = await bcrypt.hash("rovehire123", 12);
  await db.collection("users").insertMany([
    {
      email: "hr@rove.com",
      passwordHash,
      name: "Sarah Chen",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);
  console.log("Created HR user: hr@rove.com / rovehire123");

  // 2. Create 3 job openings
  const jobsData = [
    {
      title: "Senior Frontend Engineer",
      description:
        "We are looking for an experienced Frontend Engineer to lead the development of our customer-facing dashboard. You will work closely with the design and product teams to build performant, accessible, and beautiful interfaces using React and Next.js. This role requires deep expertise in modern JavaScript frameworks, state management, and CSS architecture.",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "GraphQL"],
      status: "Open",
      createdAt: new Date("2025-06-01"),
      updatedAt: new Date("2025-06-01"),
    },
    {
      title: "Backend Engineer — Platform",
      description:
        "Join our Platform team to design and build the core APIs and services that power ROVE's dashcam ecosystem. You will work on real-time data pipelines, fleet management APIs, and integrations with hardware devices. Experience with distributed systems and event-driven architectures is highly valued.",
      skills: ["Node.js", "Python", "PostgreSQL", "Redis", "Docker", "AWS"],
      status: "Open",
      createdAt: new Date("2025-06-10"),
      updatedAt: new Date("2025-06-10"),
    },
    {
      title: "Product Designer",
      description:
        "ROVE is looking for a Product Designer to own the end-to-end design of our fleet management tools. You will conduct user research, create wireframes and prototypes, and collaborate with engineers to ship polished features. We value designers who think in systems and care deeply about usability.",
      skills: ["Figma", "User Research", "Design Systems", "Prototyping", "Interaction Design"],
      status: "Closed",
      createdAt: new Date("2025-05-15"),
      updatedAt: new Date("2025-07-01"),
    },
  ];

  const jobsResult = await db.collection("jobs").insertMany(jobsData);
  const jobIds = Object.values(jobsResult.insertedIds);
  console.log(`Created ${jobIds.length} jobs.`);

  // 3. Create 5 candidates in varying states

  // Candidate 1: Applied (linked to job 1)
  const candidate1 = {
    name: "Arjun Mehta",
    email: "arjun.mehta@example.com",
    jobId: jobIds[0],
    status: "Applied",
    resumeUrl: "https://example.com/resumes/arjun-mehta.pdf",
    resumeFileName: "arjun-mehta-resume.pdf",
    createdAt: new Date("2025-07-01"),
    updatedAt: new Date("2025-07-01"),
  };

  // Candidate 2: Form Submitted (linked to job 1)
  const candidate2 = {
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    jobId: jobIds[0],
    status: "Form Submitted",
    resumeUrl: "https://example.com/resumes/priya-sharma.pdf",
    resumeFileName: "priya-sharma-resume.pdf",
    phone: "+91 98765 43210",
    location: "Mumbai, India",
    currentRole: "Frontend Developer at TechCorp",
    noticePeriod: "30 days",
    salaryExpectation: "INR 22,00,000 per annum",
    linkedin: "https://linkedin.com/in/priyasharma",
    createdAt: new Date("2025-06-28"),
    updatedAt: new Date("2025-07-02"),
  };

  // Candidate 3: Interview Scheduled with feedback (linked to job 2)
  const candidate3 = {
    name: "Rahul Verma",
    email: "rahul.verma@example.com",
    jobId: jobIds[1],
    status: "Interview Scheduled",
    resumeUrl: "https://example.com/resumes/rahul-verma.pdf",
    resumeFileName: "rahul-verma-resume.pdf",
    phone: "+91 87654 32109",
    location: "Bangalore, India",
    currentRole: "Backend Engineer at StartupXYZ",
    noticePeriod: "60 days",
    salaryExpectation: "INR 28,00,000 per annum",
    linkedin: "https://linkedin.com/in/rahulverma",
    createdAt: new Date("2025-06-20"),
    updatedAt: new Date("2025-07-04"),
  };

  // Candidate 4: Offer Sent (linked to job 2)
  const candidate4 = {
    name: "Sneha Patel",
    email: "sneha.patel@example.com",
    jobId: jobIds[1],
    status: "Offer Sent",
    resumeUrl: "https://example.com/resumes/sneha-patel.pdf",
    resumeFileName: "sneha-patel-resume.pdf",
    phone: "+91 76543 21098",
    location: "Hyderabad, India",
    currentRole: "Senior Software Engineer at BigTech",
    noticePeriod: "90 days",
    salaryExpectation: "INR 35,00,000 per annum",
    linkedin: "https://linkedin.com/in/snehapatel",
    createdAt: new Date("2025-06-15"),
    updatedAt: new Date("2025-07-06"),
  };

  // Candidate 5: Rejected (linked to job 3)
  const candidate5 = {
    name: "Vikram Singh",
    email: "vikram.singh@example.com",
    jobId: jobIds[2],
    status: "Rejected",
    resumeUrl: "https://example.com/resumes/vikram-singh.pdf",
    resumeFileName: "vikram-singh-resume.pdf",
    phone: "+91 65432 10987",
    location: "Delhi, India",
    currentRole: "UX Designer at DesignStudio",
    noticePeriod: "15 days",
    salaryExpectation: "INR 18,00,000 per annum",
    linkedin: "https://linkedin.com/in/vikramsingh",
    rejectionReason: "Skill set did not align with the team's immediate needs. Portfolio lacked enterprise-scale design system experience.",
    createdAt: new Date("2025-06-10"),
    updatedAt: new Date("2025-07-03"),
  };

  const candidatesResult = await db
    .collection("candidates")
    .insertMany([candidate1, candidate2, candidate3, candidate4, candidate5]);
  const candidateIds = Object.values(candidatesResult.insertedIds);
  console.log(`Created ${candidateIds.length} candidates.`);

  // Magic link tokens for candidates 1 and 2
  const rawToken1 = crypto.randomBytes(32).toString("hex");
  const rawToken2 = crypto.randomBytes(32).toString("hex");

  await db.collection("magiclinktokens").insertMany([
    {
      candidateId: candidateIds[0],
      tokenHash: crypto.createHash("sha256").update(rawToken1).digest("hex"),
      expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      usedAt: null,
      createdAt: new Date("2025-07-01"),
    },
    {
      candidateId: candidateIds[1],
      tokenHash: crypto.createHash("sha256").update(rawToken2).digest("hex"),
      expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      usedAt: new Date("2025-07-02"),
      createdAt: new Date("2025-06-28"),
    },
  ]);

  // Timeline events
  const timelineEvents = [
    // Candidate 1
    { candidateId: candidateIds[0], type: "applied", payload: { jobTitle: "Senior Frontend Engineer", addedBy: "Sarah Chen" }, createdAt: new Date("2025-07-01T10:00:00") },

    // Candidate 2
    { candidateId: candidateIds[1], type: "applied", payload: { jobTitle: "Senior Frontend Engineer", addedBy: "Sarah Chen" }, createdAt: new Date("2025-06-28T09:00:00") },
    { candidateId: candidateIds[1], type: "form_submitted", payload: { phone: "+91 98765 43210", location: "Mumbai, India" }, createdAt: new Date("2025-07-02T14:00:00") },

    // Candidate 3
    { candidateId: candidateIds[2], type: "applied", payload: { jobTitle: "Backend Engineer — Platform", addedBy: "Sarah Chen" }, createdAt: new Date("2025-06-20T11:00:00") },
    { candidateId: candidateIds[2], type: "form_submitted", payload: { phone: "+91 87654 32109", location: "Bangalore, India" }, createdAt: new Date("2025-06-25T16:00:00") },
    { candidateId: candidateIds[2], type: "interview_scheduled", payload: { type: "Screening", interviewer: "Amit Kumar", scheduledBy: "Sarah Chen" }, createdAt: new Date("2025-07-01T10:00:00") },
    { candidateId: candidateIds[2], type: "feedback_recorded", payload: { type: "Screening", interviewer: "Amit Kumar", recommendation: "hire", note: "Strong system design skills, excellent communication. Recommended for technical round." }, createdAt: new Date("2025-07-03T15:00:00") },
    { candidateId: candidateIds[2], type: "interview_scheduled", payload: { type: "Technical", interviewer: "Deepa Nair", scheduledBy: "Sarah Chen" }, createdAt: new Date("2025-07-04T09:00:00") },

    // Candidate 4
    { candidateId: candidateIds[3], type: "applied", payload: { jobTitle: "Backend Engineer — Platform", addedBy: "Sarah Chen" }, createdAt: new Date("2025-06-15T08:00:00") },
    { candidateId: candidateIds[3], type: "form_submitted", payload: { phone: "+91 76543 21098", location: "Hyderabad, India" }, createdAt: new Date("2025-06-18T12:00:00") },
    { candidateId: candidateIds[3], type: "interview_scheduled", payload: { type: "Screening", interviewer: "Amit Kumar", scheduledBy: "Sarah Chen" }, createdAt: new Date("2025-06-22T10:00:00") },
    { candidateId: candidateIds[3], type: "feedback_recorded", payload: { type: "Screening", interviewer: "Amit Kumar", recommendation: "hire", note: "Very impressive. Deep understanding of distributed systems." }, createdAt: new Date("2025-06-24T16:00:00") },
    { candidateId: candidateIds[3], type: "interview_scheduled", payload: { type: "Technical", interviewer: "Deepa Nair", scheduledBy: "Sarah Chen" }, createdAt: new Date("2025-06-26T09:00:00") },
    { candidateId: candidateIds[3], type: "feedback_recorded", payload: { type: "Technical", interviewer: "Deepa Nair", recommendation: "hire", note: "Excellent coding skills. Solved the system design problem elegantly." }, createdAt: new Date("2025-06-28T17:00:00") },
    { candidateId: candidateIds[3], type: "offer_generated", payload: { roleTitle: "Backend Engineer", currency: "INR", salary: "32,00,000", startDate: "2025-08-15", manager: "Amit Kumar", location: "Bangalore, India", generatedBy: "Sarah Chen" }, createdAt: new Date("2025-07-06T11:00:00") },

    // Candidate 5
    { candidateId: candidateIds[4], type: "applied", payload: { jobTitle: "Product Designer", addedBy: "Sarah Chen" }, createdAt: new Date("2025-06-10T09:00:00") },
    { candidateId: candidateIds[4], type: "form_submitted", payload: { phone: "+91 65432 10987", location: "Delhi, India" }, createdAt: new Date("2025-06-14T13:00:00") },
    { candidateId: candidateIds[4], type: "interview_scheduled", payload: { type: "Screening", interviewer: "Riya Gupta", scheduledBy: "Sarah Chen" }, createdAt: new Date("2025-06-20T10:00:00") },
    { candidateId: candidateIds[4], type: "feedback_recorded", payload: { type: "Screening", interviewer: "Riya Gupta", recommendation: "no-hire", note: "Portfolio lacked enterprise-scale design system experience. Not a fit for current team needs." }, createdAt: new Date("2025-06-22T15:00:00") },
    { candidateId: candidateIds[4], type: "rejected", payload: { reason: "Skill set did not align with the team's immediate needs. Portfolio lacked enterprise-scale design system experience.", updatedBy: "Sarah Chen" }, createdAt: new Date("2025-07-03T10:00:00") },
  ];

  await db.collection("timelineevents").insertMany(timelineEvents);
  console.log(`Created ${timelineEvents.length} timeline events.`);

  // Interviews
  const interviewsData = [
    // Candidate 3 interviews
    {
      candidateId: candidateIds[2],
      date: new Date("2025-07-02T10:30:00"),
      type: "Screening",
      interviewer: "Amit Kumar",
      notes: "Focus on system design fundamentals and communication skills.",
      status: "Completed",
      feedback: { recommendation: "hire", note: "Strong system design skills, excellent communication. Recommended for technical round." },
      createdAt: new Date("2025-07-01T10:00:00"),
      updatedAt: new Date("2025-07-03T15:00:00"),
    },
    {
      candidateId: candidateIds[2],
      date: new Date("2025-07-10T14:00:00"),
      type: "Technical",
      interviewer: "Deepa Nair",
      notes: "Live coding exercise + architecture discussion.",
      status: "Scheduled",
      createdAt: new Date("2025-07-04T09:00:00"),
      updatedAt: new Date("2025-07-04T09:00:00"),
    },

    // Candidate 4 interviews
    {
      candidateId: candidateIds[3],
      date: new Date("2025-06-23T11:00:00"),
      type: "Screening",
      interviewer: "Amit Kumar",
      notes: "Initial screening for platform team.",
      status: "Completed",
      feedback: { recommendation: "hire", note: "Very impressive. Deep understanding of distributed systems." },
      createdAt: new Date("2025-06-22T10:00:00"),
      updatedAt: new Date("2025-06-24T16:00:00"),
    },
    {
      candidateId: candidateIds[3],
      date: new Date("2025-06-27T15:00:00"),
      type: "Technical",
      interviewer: "Deepa Nair",
      notes: "Deep dive into distributed systems and coding.",
      status: "Completed",
      feedback: { recommendation: "hire", note: "Excellent coding skills. Solved the system design problem elegantly." },
      createdAt: new Date("2025-06-26T09:00:00"),
      updatedAt: new Date("2025-06-28T17:00:00"),
    },

    // Candidate 5 interview
    {
      candidateId: candidateIds[4],
      date: new Date("2025-06-21T10:00:00"),
      type: "Screening",
      interviewer: "Riya Gupta",
      notes: "Portfolio review and design process discussion.",
      status: "Completed",
      feedback: { recommendation: "no-hire", note: "Portfolio lacked enterprise-scale design system experience. Not a fit for current team needs." },
      createdAt: new Date("2025-06-20T10:00:00"),
      updatedAt: new Date("2025-06-22T15:00:00"),
    },
  ];

  await db.collection("interviews").insertMany(interviewsData);
  console.log(`Created ${interviewsData.length} interviews.`);

  // Documents for candidate 4 (Offer Sent)
  await db.collection("documents").insertMany([
    {
      candidateId: candidateIds[3],
      type: "Offer",
      blobUrl: "https://example.com/documents/offer-sneha-patel.pdf",
      formSnapshot: {
        roleTitle: "Backend Engineer",
        currency: "INR",
        salary: "32,00,000",
        startDate: "2025-08-15",
        manager: "Amit Kumar",
        location: "Bangalore, India",
      },
      createdAt: new Date("2025-07-06T11:00:00"),
    },
    {
      candidateId: candidateIds[3],
      type: "NDA",
      blobUrl: "https://example.com/documents/nda-sneha-patel.pdf",
      formSnapshot: {
        roleTitle: "Backend Engineer",
        currency: "INR",
        salary: "32,00,000",
        startDate: "2025-08-15",
        manager: "Amit Kumar",
        location: "Bangalore, India",
      },
      createdAt: new Date("2025-07-06T11:00:00"),
    },
  ]);
  console.log("Created offer documents for Sneha Patel.");

  console.log("\n--- Seed Complete ---");
  console.log("HR Login: hr@rove.com / rovehire123");
  console.log(`Magic link for Arjun Mehta (Applied): /apply/${rawToken1}`);

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
