CREATE TYPE "InquiryType" AS ENUM (
  'CONTACT',
  'CONSULTATION',
  'QUOTE',
  'PROJECT',
  'TECHNICAL_DISCOVERY',
  'TEAM_EXTENSION',
  'PARTNERSHIP',
  'CAREER'
);

CREATE TYPE "InquiryStatus" AS ENUM (
  'NEW',
  'REVIEWED',
  'IN_PROGRESS',
  'CLOSED'
);

CREATE TABLE "Inquiry" (
  "id" TEXT NOT NULL,
  "type" "InquiryType" NOT NULL,
  "status" "InquiryStatus" NOT NULL DEFAULT 'NEW',
  "name" VARCHAR(120) NOT NULL,
  "email" VARCHAR(254) NOT NULL,
  "message" VARCHAR(5000) NOT NULL,
  "metadata" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "Inquiry_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Inquiry_type_status_createdAt_idx" ON "Inquiry"("type", "status", "createdAt");
CREATE INDEX "Inquiry_email_createdAt_idx" ON "Inquiry"("email", "createdAt");
