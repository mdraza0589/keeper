import express from "express";
import { loginUser, logoutUser, registerUser } from "../Controller/user-controller.js";
const router = express.Router();

router.post('/login', loginUser)
router.post('/register', registerUser)
router.post("/logout", logoutUser);

export default router;

