/*
  Warnings:

  - The values [RETEAM_ASSESSMENT] on the enum `IssueType` will be removed. If these variants are still used in the database, this will fail.
  - Added the required column `refreshToken` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "IssueType_new" AS ENUM ('CLOUD_SECURITY', 'REDTEAM_ASSESSMENT', 'VAPT');
ALTER TABLE "Issue" ALTER COLUMN "type" TYPE "IssueType_new" USING ("type"::text::"IssueType_new");
ALTER TYPE "IssueType" RENAME TO "IssueType_old";
ALTER TYPE "IssueType_new" RENAME TO "IssueType";
DROP TYPE "public"."IssueType_old";
COMMIT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "avatar" TEXT,
ADD COLUMN     "refreshToken" TEXT NOT NULL;
