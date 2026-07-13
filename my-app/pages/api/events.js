import { db } from "../../configs/dbConnect";
import { Events } from "../../configs/dbSchema";
import { Clerk } from "@clerk/clerk-sdk-node";
import { eq } from "drizzle-orm";

const clerkClient = new Clerk({ apiKey: "sk_test_Q2ygQUq3FuRn3W8QnRuN57wKCZ0IN8wyGA5qToi9C5" });

export default async function handler(req, res) {
  if (req.method === "POST") {
    const {
      event_title,
      event_date,
      event_time_from,
      event_time_to,
      event_description,
    } = req.body;

    try {
      // Extract user session from request headers or cookies
      const { sessionId } = req.headers; // Or another method depending on your setup

      // Verify session and get user info
      const user = await clerkClient.sessions.verifySession(sessionId);
      if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const userEmail = user.emailAddresses[0].emailAddress;

      // Save the event in the database
      await db.insert(Events).values({
        id: crypto.randomUUID(), // Generate a unique ID
        eventTitle: event_title,
        eventDate: new Date(event_date),
        eventTimeFrom: event_time_from,
        eventTimeTo: event_time_to,
        eventDescription: event_description,
        creatorEmail: userEmail, // Add the logged-in user's email
        createdAt: new Date().toISOString(), // Add creation time
      });

      res.status(200).json({ message: "Event saved successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to save event" });
    }
  } else if (req.method === "GET") {
    try {
      const { sessionId } = req.headers;

      // Verify session and get user info
      const user = await clerkClient.sessions.verifySession(sessionId);
      if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const userEmail = user.emailAddresses[0].emailAddress;

      // Fetch events created by the logged-in user
      const result = await db
        .select()
        .from(Events)
        .where(eq(Events.creator_email, userEmail));

      res.status(200).json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to fetch events" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
