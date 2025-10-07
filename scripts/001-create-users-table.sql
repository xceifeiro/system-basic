CREATE TABLE "public"."users" ( 
  "id" SERIAL,
  "email" VARCHAR(255) NOT NULL,
  "phone" VARCHAR(20) NULL,
  "status" VARCHAR(50) NOT NULL DEFAULT 'ativo'::character varying ,
  "password_hash" VARCHAR(255) NOT NULL,
  "role" USER-DEFINED NOT NULL DEFAULT 'user'::user_role ,
  "created_at" TIMESTAMP WITH TIME ZONE NULL DEFAULT CURRENT_TIMESTAMP ,
  "updated_at" TIMESTAMP WITH TIME ZONE NULL DEFAULT CURRENT_TIMESTAMP ,
  CONSTRAINT "users_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "users_email_key" UNIQUE ("email"),
  CONSTRAINT "users_phone_key" UNIQUE ("phone")
);
CREATE INDEX "idx_users_email" 
ON "public"."users" (
  "email" ASC
);
CREATE INDEX "idx_users_status" 
ON "public"."users" (
  "status" ASC
);
CREATE INDEX "idx_users_role" 
ON "public"."users" (
  "role" ASC
);
