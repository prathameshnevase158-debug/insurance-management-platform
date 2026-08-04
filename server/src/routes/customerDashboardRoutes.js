import express from "express";

import { customerDashboard } from "../controllers/customerDashboardController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/",
  protect,
  customerDashboard
);

export default router;