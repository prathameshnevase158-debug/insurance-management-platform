import { body } from "express-validator";

export const paymentValidation = [
  body("policyId")
    .isInt()
    .withMessage("Policy ID is required"),

  body("amount")
    .isFloat()
    .withMessage("Amount is required"),

  body("paymentStatus")
    .notEmpty()
    .withMessage("Payment Status is required"),
];