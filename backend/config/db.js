import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();

const cn = async () => {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("Db is connected"))
    .catch((err) => console.error(err.message, "Db connection failed"));
};

export default cn;
