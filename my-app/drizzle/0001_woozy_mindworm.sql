ALTER TABLE "questions" ALTER COLUMN "question_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "questions" ALTER COLUMN "question_id" SET DEFAULT gen_random_uuid();