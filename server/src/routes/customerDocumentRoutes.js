import express from "express";

import { getMyDocuments } from "../controllers/customerDocumentController.js";

import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/",
  protect,
  authorize("CUSTOMER"),
  getMyDocuments
);

export default router;