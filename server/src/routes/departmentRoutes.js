import express from "express";

import {
  createDepartment,
  getDepartments,
  deleteDepartment,
} from "../controllers/departmentController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// ================= GET ALL =================

router.get(
  "/",
  protect,
  authorize("ADMIN"),
  getDepartments
);

// ================= CREATE =================

router.post(
  "/",
  protect,
  authorize("ADMIN"),
  createDepartment
);

// ================= DELETE =================

router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  deleteDepartment
);

export default router;