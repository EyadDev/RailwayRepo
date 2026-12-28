const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

async function main(){
    if (!MONGO_URI) {
        throw new Error("MONGO_URI environment variable is not set");
    }

    await mongoose.connect(MONGO_URI);
    console.log("successful connection to MongoDB");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

main().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
