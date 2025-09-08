import express from "express";
import noteRoutes from "./routes/notesRoutes.js";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";               // ✅ add this import
import { connectDB } from "./config/db.js";   // ✅ add .js extension

dotenv.config();

const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();
const app = express();

app.use(express.json());

// CORS setup for development
if (process.env.NODE_ENV !== "production") {
    app.use(
        cors({
            origin: "http://localhost:5173",
        })
    );
}

// API routes
app.use("/api/notes", noteRoutes);

// Serve frontend in production
if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../Frontend/dist")));   // ✅ fixed folder name

    app.get(/.*/, (req, res) => {
        res.sendFile(path.join(__dirname, "../Frontend", "dist", "index.html"));
    });
}

// Connect DB then start server
connectDB().then(() => {   // ✅ call function
    app.listen(PORT, () => {
        console.log(`✅ Server running on port ${PORT}`);
    });
}).catch((err) => {
    console.error("❌ Database connection failed:", err);
});
