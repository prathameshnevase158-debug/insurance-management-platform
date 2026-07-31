import express from "express";

import {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
} from "../controllers/paymentController.js";

import { paymentValidation } from "../validations/paymentValidation.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: Premium Payment Management APIs
 */

/**
 * @swagger
 * /api/payments:
 *   post:
 *     summary: Create Payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Payment Created Successfully
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  paymentValidation,
  createPayment
);

/**
 * @swagger
 * /api/payments:
 *   get:
 *     summary: Get All Payments
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Payments fetched successfully
 */
router.get(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  getPayments
);

/**
 * @swagger
 * /api/payments/{id}:
 *   get:
 *     summary: Get Payment By ID
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Payment fetched successfully
 *       404:
 *         description: Payment not found
 */
router.get(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  getPaymentById
);

/**
 * @swagger
 * /api/payments/{id}:
 *   put:
 *     summary: Update Payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Payment Updated Successfully
 *       404:
 *         description: Payment not found
 */
router.put(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  updatePayment
);

/**
 * @swagger
 * /api/payments/{id}:
 *   delete:
 *     summary: Delete Payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Payment Deleted Successfully
 *       404:
 *         description: Payment not found
 */
router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  deletePayment
);

export default router;