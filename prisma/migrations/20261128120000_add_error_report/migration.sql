-- Report-an-error form. Additive only.

-- CreateTable
CREATE TABLE IF NOT EXISTS "error_reports" (
    "id" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "page_url" TEXT,
    "message" TEXT NOT NULL,
    "email" TEXT,
    "user_id" TEXT,
    "user_agent" TEXT,
    "status" TEXT NOT NULL DEFAULT 'new',
    "admin_note" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "error_reports_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX IF NOT EXISTS "error_reports_status_created_at_idx" ON "error_reports"("status", "created_at" DESC);
