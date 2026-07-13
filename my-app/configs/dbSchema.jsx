
import { sql } from "drizzle-orm";
import { bigint } from "drizzle-orm/mysql-core";
import { 
  pgTable, 
  serial, 
  varchar, 
  jsonb, 
  boolean, 
  integer, 
  json, 
  time, 
  date, 
  timestamp, 
  text,
  real,
  pgEnum,
  uuid,
} from "drizzle-orm/pg-core";

export const CourseList = pgTable("courseList", {
  id: serial("id").primaryKey(),
  courseId: varchar("courseId").notNull(),
  name: varchar("name").notNull(),
  category: varchar("category").notNull(),
  level: varchar("level").notNull(),
  courseOutput: jsonb("courseOutput").notNull(),
  courseBanner: varchar("courseBanner").default("/placeholder.png"),
  publish: boolean("publish").default(false),
  creator_email: varchar("creator_email").references(() => Users.email), // Reference to Users.email
});

export const Chapters = pgTable('chapters', {
  id: serial('id').primaryKey(),
  courseId: varchar('courseId').notNull(),
  chapterId: integer('chapterId').notNull(),
  content: json('content').notNull(),
  videoId: varchar('videoId').notNull()
});

export const Users = pgTable('users', {
  user_id: integer('user_id').primaryKey(),
  password: varchar('password').notNull(),
  full_name: varchar('full_name').notNull(),
  gender: varchar('gender').notNull(),
  email: varchar('email').notNull().unique(),
  age: integer('age').notNull(),
  phone_number: varchar('phone_number').notNull(),
  last_login: varchar('last_login').notNull(),
  area_of_interest: varchar('area_of_interest').notNull(),
  recommend_course: varchar('recommend_course').notNull(),
  time_spent: integer('time_spent')
});


const gameTypeEnum = pgEnum("gameType", ["mcq", "open_ended"]);

export const Games = pgTable("games", {
  game_id: varchar("game_id").primaryKey(),
  creator_email: varchar("creator_email").references(() => Users.email).notNull(),
  timeStarted: timestamp("timeStarted").notNull(),
  topic: varchar("topic").notNull(),
  timeEnded: timestamp("timeEnded"),
  gameType: gameTypeEnum("gameType").notNull(),
});

export const Questions = pgTable("questions", {
  question_id: uuid("question_id").primaryKey().default(sql`gen_random_uuid()`),
  question: varchar("question").notNull(),
  answer: varchar("answer").notNull(),
  game_id: varchar("game_id").references(() => Games.game_id).notNull(),
  options: json("options"),
  percentageCorrect: real("percentageCorrect"),
  isCorrect: boolean("isCorrect"),
  questionType: gameTypeEnum("questionType").notNull(),
  userAnswer: varchar("userAnswer"),
});

export const Topiccount = pgTable("topiccount", {
  id: varchar("id").primaryKey(),
  topic: varchar("topic").unique().notNull(),
  count: integer("count").notNull().default(0),
});

export const Events = pgTable("events", {
  id: varchar("id").primaryKey(),
  eventTitle: varchar("event_title").notNull(),
  eventDate: date("event_date").notNull(),
  eventTimeFrom: time("event_time_from").notNull(),
  eventTimeTo: time("event_time_to").notNull(),
  eventDescription: varchar("event_description"),
  creatorEmail: varchar("creator_email")
    .notNull()
    .references(() => Users.email),
  createdAt: time("createdAt").notNull()
});

export const MockInterview = pgTable('mockInterview',{
  id:serial('id').primaryKey(),
  jsonMockResp:text('jsonMockResp').notNull(),
  jobPosition: varchar('jobPosition').notNull(),
  jobDesc: varchar('jobDesc').notNull(),
  jobExperience: varchar('jobExperience').notNull(),
  createdBy:varchar('createdBy').notNull(),
  createdAt: varchar('createdAt'),
  mockId: varchar('mockId').notNull()
});