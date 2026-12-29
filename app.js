const express = require("express");
const cors = require("cors");
const coursesRouter = require("./routes/courses");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "broken" });
});

app.use("/courses", coursesRouter);

module.exports = app;
