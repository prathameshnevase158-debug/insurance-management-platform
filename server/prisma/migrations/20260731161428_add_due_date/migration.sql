-- AlterTable
ALTER TABLE "public"."PremiumPayment" ADD COLUMN     "dueDate" TIMESTAMP(3),
ADD COLUMN     "remarks" TEXT,
ALTER COLUMN "paymentDate" DROP NOT NULL,
ALTER COLUMN "paymentDate" DROP DEFAULT,
ALTER COLUMN "paymentStatus" SET DEFAULT 'PENDING';
