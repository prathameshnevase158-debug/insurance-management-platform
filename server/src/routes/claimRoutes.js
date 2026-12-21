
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
  assignClaim,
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

/**
 * @swagger
 * /api/claims:
 *   post:
 *     summary: Create a new claim
 *     tags: [Claims]
 *     security:
 *       - bearerAuth: []
 */
router.post(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  claimValidation,
  createClaim
);

// ================= ASSIGN CLAIM TO AGENT =================

/**
 * @swagger
 * /api/claims/{id}/assign:
 *   patch:
 *     summary: Assign claim to an agent (Admin only)
 *     tags: [Claims]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - agentId
 *             properties:
 *               agentId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Claim assigned successfully
 *       404:
 *         description: Claim or agent not found
 */
router.patch(
  "/:id/assign",
  protect,
  authorize("ADMIN"),
  assignClaim
);

// ================= GET ALL CLAIMS =================

/**
 * @swagger
 * /api/claims:
 *   get:
 *     summary: Get all claims
 *     tags: [Claims]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  getClaims
);

// ================= GET PENDING CLAIMS =================

/**
 * @swagger
 * /api/claims/pending:
 *   get:
 *     summary: Get pending claims
 *     tags: [Claims]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/pending",
  protect,
  authorize("ADMIN", "AGENT"),
  getPendingClaims
);

// ================= GET CLAIM BY ID =================

/**
 * @swagger
 * /api/claims/{id}:
 *   get:
 *     summary: Get claim by ID
 *     tags: [Claims]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 */
router.get(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  getClaimById
);

// ================= UPDATE CLAIM =================

/**
 * @swagger
 * /api/claims/{id}:
 *   put:
 *     summary: Update claim
 *     tags: [Claims]
 *     security:
 *       - bearerAuth: []
 */
router.put(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  updateClaim
);

// ================= APPROVE CLAIM =================

/**
 * @swagger
 * /api/claims/{id}/approve:
 *   put:
 *     summary: Approve claim
 *     tags: [Claims]
 *     security:
 *       - bearerAuth: []
 */
router.put(
  "/:id/approve",
  protect,
  authorize("ADMIN", "AGENT"),
  approveClaim
);

// ================= REJECT CLAIM =================

/**
 * @swagger
 * /api/claims/{id}/reject:
 *   put:
 *     summary: Reject claim
 *     tags: [Claims]
 *     security:
 *       - bearerAuth: []
 */
router.put(
  "/:id/reject",
  protect,
  authorize("ADMIN", "AGENT"),
  rejectClaim
);

// ================= DELETE CLAIM =================

/**
 * @swagger
 * /api/claims/{id}:
 *   delete:
 *     summary: Delete claim (Admin only)
 *     tags: [Claims]
 *     security:
 *       - bearerAuth: []
 */
router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  deleteClaim
);

export default router;
