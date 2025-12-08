import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import express from "express";

import productRoutes from "./Rotues/product-router.js";
import userRoutes from "./Rotues/user-routes.js";
import { auth } from "./Middleware/auth.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();
app.use("/api/products", auth, productRoutes);
app.use("/api/user", userRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🔥 Server running on http://localhost:${PORT}`);
});

