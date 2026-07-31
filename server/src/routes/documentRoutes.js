import express from "express";

import upload from "../config/multer.js";

import {
  uploadDocument,
  getDocuments,
  getDocumentById,
  updateDocument,
  deleteDocument,
} from "../controllers/documentController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Documents
 *   description: Document Management APIs
 */

/**
 * @swagger
 * /api/documents:
 *   post:
 *     summary: Upload Document
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Document Uploaded Successfully
 */
router.post(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  upload.single("document"),
  uploadDocument
);

/**
 * @swagger
 * /api/documents:
 *   get:
 *     summary: Get All Documents
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Documents fetched successfully
 */
router.get(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  getDocuments
);

/**
 * @swagger
 * /api/documents/{id}:
 *   get:
 *     summary: Get Document By ID
 *     tags: [Documents]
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
 *         description: Document fetched successfully
 *       404:
 *         description: Document not found
 */
router.get(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  getDocumentById
);

/**
 * @swagger
 * /api/documents/{id}:
 *   put:
 *     summary: Update Document
 *     tags: [Documents]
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
 *         description: Document Updated Successfully
 *       404:
 *         description: Document not found
 */
router.put(
  "/:id",
  protect,
  authorize("ADMIN", "AGENT"),
  upload.single("document"),
  updateDocument
);

/**
 * @swagger
 * /api/documents/{id}:
 *   delete:
 *     summary: Delete Document
 *     tags: [Documents]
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
 *         description: Document Deleted Successfully
 *       404:
 *         description: Document not found
 */
router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  deleteDocument
);

export default router;