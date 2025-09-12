-- AlterTable
ALTER TABLE "public"."career" ADD COLUMN IF NOT EXISTS "country" TEXT,
ADD COLUMN IF NOT EXISTS "city" TEXT;

-- AlterTable
ALTER TABLE "public"."education" ADD COLUMN IF NOT EXISTS "country" TEXT,
ADD COLUMN IF NOT EXISTS "city" TEXT;
