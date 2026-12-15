require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();
const port = process.env.PORT;

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());


app.get("/", (req, res) => {
    res.send("SplitEasy API is running!");
});


app.get("/api/data", (req, res) => {
    res.json({ message: "GET request successful" });
});





async function startServer() {

    try {


        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing in .env file");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Atlas connected successfully!");

        app.listen(port, () => {
            console.log(`Spliteasy server running on port ${port}`);
        });

    } catch (error) {

        console.log("Server startup failed:", error.message);
        process.exit(1);
    }
}
startServer();