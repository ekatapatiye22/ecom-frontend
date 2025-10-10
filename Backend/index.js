import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import orderRoutes from "./routes/orderRoutes.js"; // New import


dotenv.config();
connectDb().then(() => {
    console.log("Database connection successful.");
}).catch(err => {
    console.error("Database connection failed:", err.message);
   
});

let app = express();
let port = process.env.PORT || 8000;

app.use(express.json());
app.use(cookieParser());

app.use((req, res, next) => {
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    next();
});

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true 
}))

app.get("/", (req, res) => {
    res.status(200).json({ message: "E-commerce Backend Server is operational." }); 
});

app.use("/api/auth", authRoutes); 

app.use("/api/user", userRoutes); 

app.use("/api/products", productRoutes);

app.use("/api/payment", paymentRoutes);

app.use("/api/orders", orderRoutes); // New route registration


app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});