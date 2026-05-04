import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { errorMiddleware } from "./middlewares/error.js";
import reservationRouter from "./routes/reservationRoute.js";
import { dbConnection } from "./database/dbConnection.js";

dotenv.config({ path: "./config.env" });

const app = express();

// ============================
// ✅ DEBUG
// ============================
console.log("PORT:", process.env.PORT);
console.log("MONGO_URI:", process.env.MONGO_URI);
console.log("FRONTEND_URL:", process.env.FRONTEND_URL);

// ============================
// ✅ MIDDLEWARES
// ============================

// 🔥 SIMPLE + RELIABLE CORS (best for dev)
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================
// ✅ ROUTES
// ============================

app.get("/", (req, res) => {
  res.json({ message: "Backend is working 🚀" });
});

app.use("/api/v1/reservation", reservationRouter);

// ============================
// ✅ DATABASE
// ============================
dbConnection();

// ============================
// ❌ ERROR HANDLER
// ============================
app.use(errorMiddleware);

export default app;