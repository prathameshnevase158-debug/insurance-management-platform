import { body } from "express-validator";

export const claimValidation = [
  body("policyId")
    .isInt()
    .withMessage("Policy ID is required"),

  body("claimAmount")
    .isFloat()
    .withMessage("Claim Amount is required"),

  body("reason")
    .notEmpty()
    .withMessage("Reason is required"),
];