import fs from 'fs';
import csv from 'csv-parser';
import { db } from './dbConnect'; // Import your Drizzle ORM database instance
import { Users } from './dbSchema'; // Import your Users table schema

// Function to insert data into the users table
async function insertDataIntoUsersTable(data) {
  try {
    await db.insert(Users).values(data);
    console.log('Data inserted successfully');
  } catch (error) {
    console.error('Error inserting data:', error);
  }
}

// Function to read CSV and process data
function readCSVAndInsertData(filePath) {
  const results = [];

  // Reading the CSV file
  fs.createReadStream(filePath)
    .pipe(csv())
    .on('data', (data) => {
      // Map CSV data to the Users table format
      const user = {
        user_id: parseInt(data.user_id),
        password: data.password,
        full_name: data.full_name,
        gender: data.gender,
        email: data.email,
        age: parseInt(data.age),
        phone_number: data.phone_number,
        last_login: data.last_login,
        area_of_interest: data.area_of_interest,
        recommend_course: data.recommend_course
      };
      results.push(user);
    })
    .on('end', async () => {
      // After reading the file, bulk insert the data
      await insertDataIntoUsersTable(results);
    });
}

// Call the function to read the CSV file and insert data
readCSVAndInsertData('D:/coding/mern/LMS/ai-course-generator/public/LMS_data1.csv');
