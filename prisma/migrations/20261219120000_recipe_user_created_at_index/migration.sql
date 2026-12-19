-- FOU-962: serve per-user recipe lists (userId, createdAt desc) from the index.
-- The composite's leading column covers the old single-column userId index.
CREATE INDEX IF NOT EXISTS "recipes_user_id_created_at_idx" ON "recipes"("user_id", "created_at" DESC);
DROP INDEX IF EXISTS "recipes_user_id_idx";
