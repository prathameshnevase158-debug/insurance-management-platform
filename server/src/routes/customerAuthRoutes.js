import express from "express";

import { customerLogin } from "../controllers/customerAuthController.js";
import { customerRegister } from "../controllers/customerRegisterController.js";

const router = express.Router();

// Customer Register
router.post("/register", customerRegister);

// Customer Login
router.post("/login", customerLogin);

export default router;