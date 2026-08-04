import express from "express";

import { getMyPayments } from "../controllers/customerPaymentController.js";

import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/",
  protect,
  authorize("CUSTOMER"),
  getMyPayments
);

export default router;