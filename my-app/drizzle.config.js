import { defineConfig } from 'drizzle-kit'
export default defineConfig({
  schema: "./configs/dbSchema.jsx",
  dialect: 'postgresql',
  dbCredentials: {
    url: "postgresql://neondb_owner:9rZNFenHQ0hX@ep-shrill-star-a5nqi4bk.us-east-2.aws.neon.tech/AI-Course-Generator?sslmode=require",
  },
  verbose: true,
  strict: true,
})