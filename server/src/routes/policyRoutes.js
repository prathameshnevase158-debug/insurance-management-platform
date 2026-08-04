import express from "express";

import {
  createPolicy,
  getPolicies,
  getPolicyById,
  updatePolicy,
  deletePolicy,
  renewPolicy,
  cancelPolicy,
  getExpiringPolicies,
  getPolicyNotifications,
} from "../controllers/policyController.js";

import { policyValidation } from "../validations/policyValidation.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Policies
 *   description: Insurance Policy Management APIs
 */

// ================= CREATE POLICY =================

router.post(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  policyValidation,
  createPolicy
);

// ================= GET ALL POLICIES =================

router.get(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  getPolicies
);

// ================= EXPIRING POLICIES =================
// IMPORTANT: Must come before "/:id"

router.get(
  "/expiring",
  protect,
  authorize("ADMIN", "AGENT"),
  getExpiringPolicies
);
router.get(
  "/notifications",
  protect,
  authorize("ADMIN", "AGENT"),
  getPolicyNotifications
);
// ================= GET POLICY BY ID =================

router.get(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  getPolicyById
);

// ================= UPDATE POLICY =================

router.put(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  updatePolicy
);

// ================= RENEW POLICY =================

router.put("/:id/renew", protect, authorize("ADMIN"), renewPolicy);

router.put("/:id/cancel", protect, authorize("ADMIN"), cancelPolicy);

// ================= DELETE POLICY =================

router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  deletePolicy
);

export default router;