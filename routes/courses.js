const express = require("express");
const Courses = require("../models/CoursesSchema")
const router = express.Router();

router.get("/", async (req, res) => {
    const courses = await Courses.find();
    res.send(courses);
});


router.get("/:title", async (req, res) => {
    const course = await Courses.find({Title: req.params.title});

    if(course.length === 0) return res.status(404).send(`Course with title ${req.params.title} was not found`);

    res.send(course);
});

router.post("/", async (req, res) => {
    const newCourse = await Courses.create({
        Title: req.body.Title,
        Description: req.body.Description,
        Instructor: req.body.Instructor,
        Price: req.body.Price,
        Category: req.body.Category,
        EnrolledStudents: req.body.EnrolledStudents
    })

    res.send(newCourse);
});

router.put("/:title", async (req, res) => {

    const updatedCourse = await Courses.updateOne({Title: req.params.title},{$set: req.body});

    if(updatedCourse.matchedCount === 0) return res.status(404).send(`Course with title ${req.params.title} was not found`);

    res.send(updatedCourse);
});

router.delete("/:title", async (req, res) => {

    const deletedCourse = await Courses.deleteOne({Title: req.params.title});

    if(deletedCourse.deletedCount === 0) return res.status(404).send(`Course with title ${req.params.title} was not found`);

    res.send(deletedCourse);
});


module.exports = router;