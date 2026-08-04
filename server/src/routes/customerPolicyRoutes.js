import express from "express";

import { getMyPolicies } from "../controllers/customerPolicyController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Customer Policies
router.get("/", protect, getMyPolicies);

export default router;