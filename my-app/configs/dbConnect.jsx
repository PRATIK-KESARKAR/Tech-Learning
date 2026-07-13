import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
const sql = neon("postgresql://neondb_owner:9rZNFenHQ0hX@ep-shrill-star-a5nqi4bk.us-east-2.aws.neon.tech/AI-Course-Generator?sslmode=require");
export const db = drizzle(sql);


