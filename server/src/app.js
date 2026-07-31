import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/authRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import policyRoutes from "./routes/policyRoutes.js";
import claimRoutes from "./routes/claimRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import excelRoutes from "./routes/excelRoutes.js";

import { swaggerUi, specs } from "./config/swagger.js";

dotenv.config();

const app = express();

// ================= MIDDLEWARE =================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

// ================= STATIC FILES =================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// src/uploads folder serve karega
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ================= HOME =================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Insurance Management Platform API Running 🚀",
  });
});

// ================= ROUTES =================

app.use("/api/auth", authRoutes);

app.use("/api/customers", customerRoutes);

app.use("/api/policies", policyRoutes);

app.use("/api/claims", claimRoutes);

app.use("/api/payments", paymentRoutes);

app.use("/api/documents", documentRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/reports", reportRoutes);

app.use("/api/excel", excelRoutes); 
// ================= SWAGGER =================

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(specs)
);

export default app;