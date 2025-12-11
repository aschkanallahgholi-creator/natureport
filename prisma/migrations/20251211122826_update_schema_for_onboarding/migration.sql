-- CreateEnum
CREATE TYPE "OrganizationType" AS ENUM ('DEVELOPER', 'BUYER', 'BOTH');

-- AlterTable
ALTER TABLE "Organization" ADD COLUMN     "city" TEXT,
ADD COLUMN     "country" TEXT,
ADD COLUMN     "description" TEXT,
ADD COLUMN     "instagram" TEXT,
ADD COLUMN     "legalForm" TEXT,
ADD COLUMN     "linkedin" TEXT,
ADD COLUMN     "logoUrl" TEXT,
ADD COLUMN     "street" TEXT,
ADD COLUMN     "stripeAccountId" TEXT,
ADD COLUMN     "stripeCustomerId" TEXT,
ADD COLUMN     "type" "OrganizationType" NOT NULL DEFAULT 'DEVELOPER',
ADD COLUMN     "videoUrl" TEXT,
ADD COLUMN     "website" TEXT,
ADD COLUMN     "zip" TEXT;
