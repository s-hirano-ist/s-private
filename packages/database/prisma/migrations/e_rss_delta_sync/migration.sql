ALTER TABLE "rss_states" ADD COLUMN "sync_floor" INT4 NOT NULL DEFAULT 0;
UPDATE "rss_states" SET "sync_floor" = "revision";

CREATE TABLE "rss_changes" (
    "user_id" STRING(128) NOT NULL,
    "revision" INT4 NOT NULL,
    "position" INT4 NOT NULL,
    "recorded_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "payload" JSONB NOT NULL,
    CONSTRAINT "rss_changes_pkey" PRIMARY KEY ("user_id", "revision", "position")
) WITH (schema_locked = false);

CREATE INDEX "rss_changes_recorded_at_user_id_revision_idx"
    ON "rss_changes" ("recorded_at", "user_id", "revision");
