// Adds sample students. Edit the list, then run: npm run seed
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Student from "./models/Student.js";

dotenv.config();

const students = [
  ["Aarav Sharma", "aarav@example.com", "CSE001", "CSE"],
  ["Priya Verma", "priya@example.com", "IT001", "IT"],
  ["Rohan Gupta", "rohan@example.com", "ECE001", "ECE"],
  ["Sneha Singh", "sneha@example.com", "ME001", "ME"],
  ["Kabir Khan", "kabir@example.com", "CSE002", "CSE"],
];

await connectDB();
for (const [name, email, rollNumber, branch] of students) {
  await Student.updateOne(
    { rollNumber },
    { name, email, rollNumber, branch },
    { upsert: true, runValidators: true },
  );
}
console.log(`Saved ${students.length} students`);
await mongoose.disconnect();
