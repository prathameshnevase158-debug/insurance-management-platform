import express from "express";
import { downloadExcel } from "../controllers/excelController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/",
  protect,
  authorize("ADMIN", "AGENT"),
  downloadExcel
);

export default router;