import express from "express";

import {
  getMyClaims,
  createMyClaim,
} from "../controllers/customerClaimController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// ================= MY CLAIMS =================

router.get(
  "/",
  protect,
  authorize("CUSTOMER"),
  getMyClaims
);

router.post(
  "/",
  protect,
  authorize("CUSTOMER"),
  createMyClaim
);

export default router;