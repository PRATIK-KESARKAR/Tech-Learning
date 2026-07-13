// pages/api/courses.js
import connectMongo from "@/configs/dbConnect";
import Course from "@/configs/dbSchema";

export default async function handler(req, res) {
  await connectMongo(); // Ensure MongoDB is connected

  const { method } = req;

  if (method === 'POST') {
    try {
      const { courseId, name, level, category, courseOutput } = req.body;

      // Create a new Course
      const newCourse = new Course({
        courseId,
        name,
        level,
        category,
        courseOutput,
      });

      // Save to the database
      const savedCourse = await newCourse.save();

      // Send response back
      res.status(201).json({ success: true, data: savedCourse });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  } else {
    res.status(405).json({ success: false, message: "Method not allowed" });
  }
}
