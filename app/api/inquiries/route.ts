import { NextResponse } from "next/server";
import { InquiryType } from "@/generated/prisma/enums";
import { z } from "zod";
import { getPrisma } from "@/lib/db";

export const runtime = "nodejs";

const metadataSchema = z.record(z.string().max(80), z.string().max(500)).refine(
  (metadata) => Object.keys(metadata).length <= 20,
  "No more than 20 additional fields are allowed."
);

const inquirySchema = z.object({
  type: z.enum([
    "contact",
    "consultation",
    "quote",
    "project",
    "technical-discovery",
    "team-extension",
    "partnership",
    "career"
  ]),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(5000),
  metadata: metadataSchema.optional()
}).strict();

const inquiryTypes = {
  contact: InquiryType.CONTACT,
  consultation: InquiryType.CONSULTATION,
  quote: InquiryType.QUOTE,
  project: InquiryType.PROJECT,
  "technical-discovery": InquiryType.TECHNICAL_DISCOVERY,
  "team-extension": InquiryType.TEAM_EXTENSION,
  partnership: InquiryType.PARTNERSHIP,
  career: InquiryType.CAREER
} satisfies Record<z.infer<typeof inquirySchema>["type"], InquiryType>;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 16 * 1024) {
    return NextResponse.json({ error: "Request body is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Check the form fields and try again.", fields: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const phone = parsed.data.metadata?.phone;
  if (
    (parsed.data.type === "contact" && !phone) ||
    (phone !== undefined && !/^[+()\d.\-\s]{7,40}$/.test(phone))
  ) {
    return NextResponse.json({ error: "Enter a valid phone number." }, { status: 400 });
  }

  try {
    const prisma = getPrisma();
    await prisma.inquiry.create({
      data: {
        type: inquiryTypes[parsed.data.type],
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        message: parsed.data.message,
        ...(parsed.data.metadata ? { metadata: parsed.data.metadata } : {})
      }
    });
    return NextResponse.json({ message: "Your inquiry was received. The GEEZEE team will follow up." }, { status: 201 });
  } catch (error) {
    console.error("Could not save an inquiry:", error);
    return NextResponse.json(
      { error: "Inquiry storage is unavailable. Please try again later or contact GEEZEE by email." },
      { status: 503 }
    );
  }
}
