import express from "express";

import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getDepartments,
  createDepartment,
} from "../controllers/employeeController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// ================= DEPARTMENTS =================

router.get(
  "/departments/all",
  protect,
  authorize("ADMIN"),
  getDepartments
);

router.post(
  "/departments",
  protect,
  authorize("ADMIN"),
  createDepartment
);

// ================= EMPLOYEES =================

router.get(
  "/",
  protect,
  authorize("ADMIN"),
  getEmployees
);

router.post(
  "/",
  protect,
  authorize("ADMIN"),
  createEmployee
);

router.get(
  "/:id",
  protect,
  authorize("ADMIN"),
  getEmployeeById
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN"),
  updateEmployee
);

router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  deleteEmployee
);

export default router;