import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";  // ✅ ini MySQL, bukan function
import authRoutes from "./routes/authrouters.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);

// run server
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
