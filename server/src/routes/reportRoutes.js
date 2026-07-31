import express from "express";

import { getReports } from "../controllers/reportController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: Reports & Analytics APIs
 */

/**
 * @swagger
 * /api/reports:
 *   get:
 *     summary: Get Reports Dashboard
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Reports fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/",
  protect,
  authorize("ADMIN"),
  getReports
);

export default router;