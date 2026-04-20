import express from "express";
import { login, logout, myProfile, register, updateProfile } from "../controller/userController.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

router.post("/login", login);
router.get("/logout", isAuthenticated, logout);
router.get("/me", isAuthenticated, myProfile);
router.post("/register", register);
router.put("/update", isAuthenticated, updateProfile);

export default router;