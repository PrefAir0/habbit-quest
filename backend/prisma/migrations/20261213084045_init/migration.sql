-- CreateEnum
CREATE TYPE "enum_questStatus" AS ENUM ('COMPLEATED', 'NOTCOMPLATED', 'BURN', 'OVERDUE');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "login" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "lives" INTEGER NOT NULL DEFAULT 3,
    "timezone" TEXT NOT NULL DEFAULT 'Russia/Moscow',

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "templates" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "userID" TEXT NOT NULL,
    "completed_count" INTEGER NOT NULL DEFAULT 0,
    "days_interval" INTEGER NOT NULL DEFAULT 1,
    "nextRunAt" DATE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "templates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quests" (
    "id" TEXT NOT NULL,
    "template_id" TEXT NOT NULL,
    "next_run_at" DATE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "status" "enum_questStatus" NOT NULL DEFAULT 'NOTCOMPLATED',

    CONSTRAINT "quests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_login_key" ON "users"("login");

-- CreateIndex
CREATE UNIQUE INDEX "templates_title_key" ON "templates"("title");

-- CreateIndex
CREATE INDEX "templates_completed_count_createdAt_idx" ON "templates"("completed_count", "createdAt");

-- CreateIndex
CREATE INDEX "quests_next_run_at_idx" ON "quests"("next_run_at");

-- AddForeignKey
ALTER TABLE "templates" ADD CONSTRAINT "templates_userID_fkey" FOREIGN KEY ("userID") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quests" ADD CONSTRAINT "quests_template_id_fkey" FOREIGN KEY ("template_id") REFERENCES "templates"("id") ON DELETE CASCADE ON UPDATE CASCADE;
