CREATE TABLE "widget_registrations" (
    "user_id" STRING(64) NOT NULL,
    "installation_id" UUID NOT NULL,
    "token_hash" STRING(64) NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "widget_registrations_pkey" PRIMARY KEY ("user_id", "installation_id")
) WITH (schema_locked = false);

CREATE UNIQUE INDEX "widget_registrations_token_hash_key" ON "widget_registrations"("token_hash");
CREATE INDEX "articles_user_id_status_idx" ON "articles"("user_id", "status");

ALTER TABLE "widget_registrations" ADD CONSTRAINT "widget_registrations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
