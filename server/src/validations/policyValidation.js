import { body } from "express-validator";

export const policyValidation = [
  body("customerId")
    .isInt()
    .withMessage("Customer ID is required"),

  body("policyType")
    .notEmpty()
    .withMessage("Policy Type is required"),

  body("premiumAmount")
    .isFloat()
    .withMessage("Premium Amount is required"),

  body("startDate")
    .notEmpty()
    .withMessage("Start Date is required"),

  body("endDate")
    .notEmpty()
    .withMessage("End Date is required"),
];