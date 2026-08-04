import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {
  getMyProfile,
  updateMyProfile,
  changePassword,
} from "../controllers/customerProfileController.js";


const router = express.Router();

// ================= GET MY PROFILE =================

router.get("/", protect, getMyProfile);

// ================= UPDATE MY PROFILE =================

router.put("/", protect, updateMyProfile);

// ================= CHANGE PASSWORD =================

router.put(
  "/change-password",
  protect,
  changePassword
);

export default router;