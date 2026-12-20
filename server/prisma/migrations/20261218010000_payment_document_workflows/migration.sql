-- Complete premium reminder tracking and document verification workflow.
ALTER TABLE "PremiumPayment" ADD COLUMN "lastReminderAt" TIMESTAMP(3);

ALTER TABLE "Document"
  ADD COLUMN "verificationStatus" TEXT NOT NULL DEFAULT 'PENDING',
  ADD COLUMN "verificationRemarks" TEXT,
  ADD COLUMN "verifiedAt" TIMESTAMP(3),
  ADD COLUMN "verifiedById" INTEGER;

CREATE INDEX "Document_verificationStatus_idx" ON "Document"("verificationStatus");
CREATE INDEX "Document_verifiedById_idx" ON "Document"("verifiedById");

ALTER TABLE "Document"
  ADD CONSTRAINT "Document_verifiedById_fkey"
  FOREIGN KEY ("verifiedById") REFERENCES "User"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;
