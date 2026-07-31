import express from "express";

import {
  createClaim,
  getClaims,
  getClaimById,
  updateClaim,
  deleteClaim,
  approveClaim,
  rejectClaim,
  getPendingClaims,
} from "../controllers/claimController.js";

import { claimValidation } from "../validations/claimValidation.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Claims
 *   description: Insurance Claim Management APIs
 */

// ================= CREATE CLAIM =================

router.post(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  claimValidation,
  createClaim
);

// ================= GET ALL CLAIMS =================

router.get(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  getClaims
);

// ================= PENDING CLAIMS =================
// IMPORTANT: Keep this before "/:id"

router.get(
  "/pending",
  protect,
  authorize("ADMIN", "AGENT"),
  getPendingClaims
);

// ================= GET CLAIM BY ID =================

router.get(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  getClaimById
);

// ================= UPDATE CLAIM =================

router.put(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  updateClaim
);

// ================= APPROVE CLAIM =================

router.put(
  "/:id/approve",
  protect,
  authorize("ADMIN", "AGENT"),
  approveClaim
);

// ================= REJECT CLAIM =================

router.put(
  "/:id/reject",
  protect,
  authorize("ADMIN", "AGENT"),
  rejectClaim
);

// ================= DELETE CLAIM =================

router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  deleteClaim
);

export default router;