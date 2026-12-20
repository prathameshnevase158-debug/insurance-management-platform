-- DropIndex
DROP INDEX "public"."Claim_assignedAgentId_idx";

-- DropIndex
DROP INDEX "public"."Document_claimId_idx";

-- DropIndex
DROP INDEX "public"."Document_policyId_idx";

-- AlterTable
ALTER TABLE "public"."Claim" ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "public"."PremiumPayment" ALTER COLUMN "updatedAt" DROP DEFAULT;
