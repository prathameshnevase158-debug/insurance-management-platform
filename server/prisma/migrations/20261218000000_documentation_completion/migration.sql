-- Documentation completion: claim assignments, secure document metadata, audit trail and settings.
ALTER TABLE "Policy" ADD COLUMN "qrToken" TEXT;
UPDATE "Policy" SET "qrToken" = md5(random()::text || clock_timestamp()::text || "id"::text);
ALTER TABLE "Policy" ALTER COLUMN "qrToken" SET NOT NULL;
CREATE UNIQUE INDEX "Policy_qrToken_key" ON "Policy"("qrToken");

ALTER TABLE "Claim" ADD COLUMN "assignedAgentId" INTEGER;
ALTER TABLE "Claim" ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
CREATE INDEX "Claim_assignedAgentId_idx" ON "Claim"("assignedAgentId");
ALTER TABLE "Claim" ADD CONSTRAINT "Claim_assignedAgentId_fkey"
  FOREIGN KEY ("assignedAgentId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "PremiumPayment" ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE "Document" ADD COLUMN "documentType" TEXT NOT NULL DEFAULT 'IDENTITY';
ALTER TABLE "Document" ADD COLUMN "mimeType" TEXT;
ALTER TABLE "Document" ADD COLUMN "fileSize" INTEGER;
ALTER TABLE "Document" ADD COLUMN "policyId" INTEGER;
ALTER TABLE "Document" ADD COLUMN "claimId" INTEGER;
CREATE INDEX "Document_policyId_idx" ON "Document"("policyId");
CREATE INDEX "Document_claimId_idx" ON "Document"("claimId");
ALTER TABLE "Document" ADD CONSTRAINT "Document_policyId_fkey"
  FOREIGN KEY ("policyId") REFERENCES "Policy"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Document" ADD CONSTRAINT "Document_claimId_fkey"
  FOREIGN KEY ("claimId") REFERENCES "Claim"("id") ON DELETE SET NULL ON UPDATE CASCADE;

CREATE TABLE "AuditLog" (
  "id" SERIAL NOT NULL,
  "actorUserId" INTEGER,
  "action" TEXT NOT NULL,
  "entity" TEXT NOT NULL,
  "entityId" TEXT,
  "method" TEXT NOT NULL,
  "path" TEXT NOT NULL,
  "statusCode" INTEGER NOT NULL,
  "metadata" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "AuditLog_entity_entityId_idx" ON "AuditLog"("entity", "entityId");
CREATE INDEX "AuditLog_createdAt_idx" ON "AuditLog"("createdAt");
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_actorUserId_fkey"
  FOREIGN KEY ("actorUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

CREATE TABLE "SystemSetting" (
  "id" SERIAL NOT NULL,
  "key" TEXT NOT NULL,
  "value" JSONB NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "SystemSetting_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "SystemSetting_key_key" ON "SystemSetting"("key");
