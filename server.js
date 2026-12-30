
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Student API Routes
app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
    res.send("Student Management System Backend is Running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Backend server running on port ${PORT}`);
    });
};

startServer();
