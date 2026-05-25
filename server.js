import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import seedAdmin from "./config/seedAdmin.js";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import notificationRoutes from "./routes/Notificationroutes.js";

dotenv.config();
connectDB().then(() => seedAdmin());

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());


app.use("/api/auth",   authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/notifications", notificationRoutes);

app.get("/", (req, res) => res.json({ message: "HOC API running..." }));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));