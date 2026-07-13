CREATE TABLE IF NOT EXISTS "chapters" (
	"id" serial PRIMARY KEY NOT NULL,
	"courseId" varchar NOT NULL,
	"chapterId" integer NOT NULL,
	"content" json NOT NULL,
	"videoId" varchar NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "courseList" (
	"id" serial PRIMARY KEY NOT NULL,
	"courseId" varchar NOT NULL,
	"name" varchar NOT NULL,
	"category" varchar NOT NULL,
	"level" varchar NOT NULL,
	"courseOutput" jsonb NOT NULL,
	"courseBanner" varchar DEFAULT '/placeholder.png',
	"publish" boolean DEFAULT false,
	"creator_email" varchar
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "events" (
	"event_id" integer PRIMARY KEY NOT NULL,
	"creator_email" varchar,
	"event_title" varchar NOT NULL,
	"event_time_from" time NOT NULL,
	"event_time_to" time NOT NULL,
	"event_date" date NOT NULL,
	"created_at" timestamp NOT NULL,
	"updated_at" timestamp,
	"event_description" text
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "games" (
	"game_id" varchar PRIMARY KEY NOT NULL,
	"creator_email" varchar NOT NULL,
	"timeStarted" timestamp NOT NULL,
	"topic" varchar NOT NULL,
	"timeEnded" timestamp,
	"gameType" "gameType" NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "questions" (
	"question_id" serial PRIMARY KEY NOT NULL,
	"question" varchar NOT NULL,
	"answer" varchar NOT NULL,
	"game_id" varchar NOT NULL,
	"options" json,
	"percentageCorrect" real,
	"isCorrect" boolean,
	"questionType" "gameType" NOT NULL,
	"userAnswer" varchar
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "users" (
	"user_id" integer PRIMARY KEY NOT NULL,
	"password" varchar NOT NULL,
	"full_name" varchar NOT NULL,
	"gender" varchar NOT NULL,
	"email" varchar NOT NULL,
	"age" integer NOT NULL,
	"phone_number" varchar NOT NULL,
	"last_login" varchar NOT NULL,
	"area_of_interest" varchar NOT NULL,
	"recommend_course" varchar NOT NULL,
	"time_spent" integer,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "courseList" ADD CONSTRAINT "courseList_creator_email_users_email_fk" FOREIGN KEY ("creator_email") REFERENCES "public"."users"("email") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "events" ADD CONSTRAINT "events_creator_email_users_email_fk" FOREIGN KEY ("creator_email") REFERENCES "public"."users"("email") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "games" ADD CONSTRAINT "games_creator_email_users_email_fk" FOREIGN KEY ("creator_email") REFERENCES "public"."users"("email") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "questions" ADD CONSTRAINT "questions_game_id_games_game_id_fk" FOREIGN KEY ("game_id") REFERENCES "public"."games"("game_id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
