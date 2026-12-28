const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const coursesRouter = require("./routes/courses");
const mongoDBuri = "mongodb+srv://hamdy-mini-twitter:lb2K24Uzy3o23maZ@lab9.at1za7t.mongodb.net/";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/courses", coursesRouter);

const DatabaseConnect = async () => {
    try{
        await mongoose.connect(mongoDBuri);
        console.log("successful connection to MongoDB");
    }
    catch(error){
        throw error;
    }
}

async function main(){
    await DatabaseConnect();

    app.listen(3000, () => {
        console.log("Server running on http://localhost:3000")
    });
}

main();