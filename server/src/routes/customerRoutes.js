import express from "express";

import {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
  getCustomerHistory,
  getCustomerGrowth,
} from "../controllers/customerController.js";

import { customerValidation } from "../validations/customerValidation.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Customers
 *   description: Customer Management APIs
 */

/**
 * @swagger
 * /api/customers:
 *   post:
 *     summary: Create Customer
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Customer Created Successfully
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  customerValidation,
  createCustomer
);

/**
 * @swagger
 * /api/customers:
 *   get:
 *     summary: Get All Customers
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Customers fetched successfully
 */
router.get(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  getCustomers
);

router.get(
  "/growth",
  protect,
  authorize("ADMIN", "AGENT"),
  getCustomerGrowth
);

/**
 * @swagger
 * /api/customers/{id}:
 *   get:
 *     summary: Get Customer By ID
 *     tags: [Customers]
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
 *         description: Customer fetched successfully
 *       404:
 *         description: Customer not found
 */
router.get(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  getCustomerById
);

/**
 * @swagger
 * /api/customers/{id}:
 *   put:
 *     summary: Update Customer
 *     tags: [Customers]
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
 *         description: Customer Updated Successfully
 */
router.put(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  updateCustomer
);

/**
 * @swagger
 * /api/customers/{id}/history:
 *   get:
 *     summary: Get Customer History
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/:id/history",
  protect,
  authorize("ADMIN", "AGENT"),
  getCustomerHistory
);

/**
 * @swagger
 * /api/customers/{id}:
 *   delete:
 *     summary: Delete Customer
 *     tags: [Customers]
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
 *         description: Customer Deleted Successfully
 *       404:
 *         description: Customer not found
 */
router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  deleteCustomer
);

export default router;