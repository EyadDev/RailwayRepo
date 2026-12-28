const mongoose = require("mongoose");

const CoursesSchema = new mongoose.Schema({
    Title: {type: String, unique: true},
    Description: String,
    Instructor: String,
    Price: Number,
    Category: String,
    EnrolledStudents: Number

});

module.exports = mongoose.model("Courses", CoursesSchema)