import express from "express";
import { login, register } from "../controllers/authControllers.js";

const router = express.Router();
//wrkg
router.post("/register", register);

//wrkg
router.post("/login",login);

export default router;
