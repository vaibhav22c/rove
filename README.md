# ROVE Hire

Internal recruitment tool for the ROVE HR team. Manages candidates from resume upload to offer letter generation.

**Live URL:** https://rove-omega.vercel.app

**Test Credentials:**
- Email: `hr@rove.com`
- Password: `rovehire123`

---

## How it is hosted

The app is deployed as a single Next.js application on **Vercel**. The database is a free-tier **MongoDB Atlas** cluster (M0), and file storage (resumes + generated PDFs) uses **Vercel Blob**.

## Tech stack and why

| Layer | Choice | Why |
|-------|--------|-----|
| **Framework** | Next.js 15 (App Router) | Full-stack in one codebase — server actions for mutations, API routes for PDF generation, middleware for auth guards. No need for a separate backend service. |
| **Database** | MongoDB Atlas (free M0) | The data is document-oriented (candidates, jobs, timeline events). MongoDB's flexible schema fits well — each candidate accumulates nested data (interviews, documents, form fields) over time. Free tier is generous and latency to Vercel's edge is low with Atlas's cloud regions. |
| **ODM** | Mongoose | Standard MongoDB ODM for Node.js. Provides schema validation, middleware hooks, and a cached connection pattern essential for serverless environments. |
| **Auth** | Auth.js v5 (NextAuth) | Credentials provider with bcrypt-hashed passwords and JWT sessions. Simple to hand over test credentials; middleware integration protects all internal routes. |
| **File Storage** | Vercel Blob | Zero-config integration with Vercel. Resumes are uploaded on candidate creation; generated PDFs are stored after server-side rendering. All files are publicly downloadable via signed URLs. |
| **PDF Generation** | @react-pdf/renderer | Offer letters and NDAs are designed as React components, rendered server-side to PDF buffers. This gives precise layout control (headers, signature blocks, detail boxes) without needing a headless browser. |
| **UI** | Tailwind CSS + shadcn/ui | Modern, customizable component library. Every component is owned code (not a dependency), so the design can be tuned to feel like Linear or Notion rather than a generic template. |

## How I approached PDF generation

I chose **@react-pdf/renderer** because it lets me design PDF templates as React components with a CSS-like style API. The templates run server-side in an API route:

1. HR fills in the offer form (role, salary, start date, manager, location).
2. A server action calls the `/api/documents` route, which renders the template to a `Buffer` using `renderToBuffer()`.
3. The buffer is uploaded to Vercel Blob and the URL is stored in the database.
4. Both the Offer Letter and NDA appear as downloadable links on the candidate's profile.

The templates use a professional layout: ROVE letterhead, structured detail boxes, signature blocks, and footer. They look like real documents.

**What I would change at scale:** At high volume, PDF rendering in serverless functions can hit cold-start and memory limits. I would move to a dedicated PDF microservice (e.g., a Docker container running Puppeteer for pixel-perfect HTML-to-PDF conversion) with a queue for batch generation. Template management would move to a CMS or admin UI.

## What I would do next

If I had another two days:

- **Job CRUD** — jobs currently only support create, would add edit (title, description, skills, status) and delete, with guards when candidates are linked.
- **Public jobs portal** — add a candidate-facing careers page where open jobs are listed and applicants can submit their resume/details directly.
- **Candidate user portal** — let applicants sign in to track their application status, upcoming interviews, submitted documents, and offer progress.
- **Application status timeline** — show candidates a simplified version of the internal timeline so they know where they are in the hiring process without exposing HR-only notes.
- **Candidate notifications** — send email updates when the application moves stages, an interview is scheduled, or an offer document is ready.
- **Saved applicant profile** — allow candidates to reuse their profile, resume, and contact details when applying to multiple roles.
- **Interview self-scheduling** — let candidates choose from available interview slots instead of HR coordinating every time manually.
- **Candidate document center** — allow applicants to upload and update resumes, portfolios, signed NDAs, offer acceptance documents, or other required files.
- **Job alerts** — let candidates subscribe to jobs by department, location, or skills and notify them when matching roles open.
- **Referral support** — allow employees or candidates to refer someone for a role and track the referral source in the HR dashboard.
- **Application withdrawal** — let candidates withdraw an application from the portal with an optional reason for HR visibility.
- **Hiring process FAQ** — add a public page explaining interview stages, expected timelines, document requirements, and contact information.
- **Candidate feedback collection** — collect feedback after rejection, offer, or interview completion to improve the hiring experience.
- **Multi-role application tracking** — show candidates all roles they have applied to in one dashboard, each with its own status.
- **Resume parsing** — automatically extract candidate details, skills, and experience from uploaded resumes to reduce manual data entry.
- **Recruiter messaging** — add simple threaded communication between HR and candidates inside the portal.
- **Email integration** — actually send the magic link via email (SendGrid/Resend) instead of just showing it in the UI.
- **Bulk actions** — select multiple candidates on the dashboard for batch status changes or rejection.
- **Analytics cards** — dashboard summary cards (total candidates, interviews this week, offers pending, time-to-hire metrics).
- **Dark mode toggle** — the design system supports it; just needs a theme switcher.
- **Search by role on dashboard** — currently searches by name/email; would add job title to the search query.
- **Pagination** — the candidate table loads all records; would add cursor-based pagination for large datasets.
- **Audit log** — a dedicated page showing all actions across all candidates, not just per-candidate timelines.
- **Mobile responsive sidebar** — collapse to a sheet on small screens.

## Anything that broke or felt off

- **PDF fonts** — `@react-pdf/renderer` bundles only Helvetica by default. Custom fonts (Inter, etc.) require font file registration which adds bundle size. Stuck with Helvetica for now — it looks clean but doesn't match the web UI's typography exactly.
- **Vercel Blob on free tier** — limited to 500 MB storage. Fine for this demo, but would need R2 or S3 for production.

## Running locally

```bash
# Install dependencies
npm install

# Copy env file and fill in your values
cp .env.example .env.local

# Seed the database (requires MONGODB_URI in .env.local)
npm run seed

# Start dev server
npm run dev
```

## Vercel deployment (required env vars)

Login fails on Vercel with a generic "server configuration" error when these are missing or wrong. In **Vercel → Project → Settings → Environment Variables**, set all of:

| Variable | Value |
|----------|-------|
| `MONGODB_URI` | Same Atlas connection string as local (include database name, e.g. `/rovehire`) |
| `AUTH_SECRET` | Same secret as local (generate with `openssl rand -base64 32`) |
| `AUTH_URL` | `https://rove-omega.vercel.app` |
| `BLOB_READ_WRITE_TOKEN` | From Vercel Blob store settings |

After adding variables, **redeploy** the project. Then seed the production database once:

```bash
# Point at the same MONGODB_URI Vercel uses, then:
npm run seed
```


## Pre-populated data

The seed script creates:
- 1 HR user (hr@rove.com / rovehire123)
- 3 job openings (2 Open, 1 Closed)
- 5 candidates in required states:
  - **Arjun Mehta** — Applied (with active magic link)
  - **Priya Sharma** — Form Submitted
  - **Rahul Verma** — Interview Scheduled (with completed screening + feedback, upcoming technical)
  - **Sneha Patel** — Offer Sent (with downloadable Offer Letter and NDA PDFs)
  - **Vikram Singh** — Rejected (with rejection reason and interview feedback)
