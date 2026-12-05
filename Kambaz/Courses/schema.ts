import mongoose from "mongoose";
const courseSchema = new mongoose.Schema({
  _id: String,
  name: String,
  number: String,
  credits: Number,
  description: String,
  // extra fields already in courses.json (used by the Dashboard cards)
  startDate: String,
  endDate: String,
  department: String,
  term: String,
  image: String,
},
{ collection: "courses" });
export default courseSchema;
