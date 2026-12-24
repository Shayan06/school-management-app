-- Create new role enum
CREATE TYPE "UserRoleNames" AS ENUM (
    'STUDENT',
    'TEACHER',
    'ADMIN'
);

-- Rename old enum
ALTER TYPE "UserRole" RENAME TO "UserRoleOld";

-- Create new UserRole table
CREATE TABLE "UserRoles" (
    "id" TEXT NOT NULL,
    "role" "UserRoleNames" NOT NULL,
    CONSTRAINT "UserRoles_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "UserRoles_role_key"
ON "UserRoles"("role");

-- Insert roles
INSERT INTO "UserRoles" ("id", "role")
VALUES
    ('00000000-0000-4000-8000-000000000001', 'STUDENT'),
    ('00000000-0000-4000-8000-000000000002', 'TEACHER'),
    ('00000000-0000-4000-8000-000000000003', 'ADMIN');

-- Add nullable roleId
ALTER TABLE "User"
ADD COLUMN "roleId" TEXT;

-- Map existing users
UPDATE "User" u
SET "roleId" = r."id"
FROM "UserRoles" r
WHERE u."role"::text = r."role"::text;

-- Add foreign key
ALTER TABLE "User"
ADD CONSTRAINT "User_roleId_fkey"
FOREIGN KEY ("roleId")
REFERENCES "UserRoles"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

-- Make roleId required
ALTER TABLE "User"
ALTER COLUMN "roleId" SET NOT NULL;

-- Remove old role column and enum
ALTER TABLE "User" DROP COLUMN "role";
DROP TYPE "UserRoleOld";

CREATE TABLE "RolePermission" (
    "roleId" TEXT NOT NULL,
    "permissionId" TEXT NOT NULL,
    CONSTRAINT "RolePermission_pkey" PRIMARY KEY ("roleId", "permissionId")
);

CREATE TABLE "Permission" (
    "id" TEXT NOT NULL,
    "permissionName" TEXT NOT NULL,
    CONSTRAINT "Permission_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Permission_permissionName_key"
ON "Permission"("permissionName");

ALTER TABLE "RolePermission"
ADD CONSTRAINT "RolePermission_roleId_fkey"
FOREIGN KEY ("roleId")
REFERENCES "UserRoles"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "RolePermission"
ADD CONSTRAINT "RolePermission_permissionId_fkey"
FOREIGN KEY ("permissionId")
REFERENCES "Permission"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;