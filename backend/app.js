const express = require("express");
const mongoose = require("mongoose");
const userRoutes = require("./routes/userRoute");

const app = express();
const cors=require("cors");
// Middleware
app.use(express.json());
app.use(cors());
// Routes
app.use("/users", userRoutes);

// Database connection
mongoose.connect("mongodb+srv://admin:P1gg9RWK1nsqkDZa@cluster0.sfvhdit.mongodb.net/yourDatabaseName?retryWrites=true&w=majority")
    .then(() => {
        console.log("Connected to MongoDB");
        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch(err => {
        console.error("Database connection failed:", err);
        process.exit(1);
    });