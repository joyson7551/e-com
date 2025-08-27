import express, { application } from "express";
import dotenv from "dotenv";
import cors from "cors";
import cn from "./config/db.js";
import authRoutes from './routes/authRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import customerRoutes from './routes/customerRoutes.js'
dotenv.config();
const app = express();
app.use(cors());

cn();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running...");
});

app.use("/auth/user", authRoutes)
app.use("/auth/admin", adminRoutes)
app.use("/", customerRoutes)

app.listen(process.env.PORT, () => {
  console.log(`server is up ad running on port http://localhost:${process.env.PORT}`);
});


