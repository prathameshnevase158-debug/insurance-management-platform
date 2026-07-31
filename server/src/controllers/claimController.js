import prisma from "../config/prisma.js";
import { validationResult } from "express-validator";

// ================= CREATE CLAIM =================

export const createClaim = async (req, res) => {
  try {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { policyId, claimAmount, reason } = req.body;

    const policy = await prisma.policy.findUnique({
      where: {
        id: Number(policyId),
      },
    });

    if (!policy) {
      return res.status(404).json({
        success: false,
        message: "Policy not found",
      });
    }

    const claim = await prisma.claim.create({
      data: {
        policyId: Number(policyId),
        claimAmount: Number(claimAmount),
        reason,
      },
    });

    res.status(201).json({
      success: true,
      message: "Claim Created Successfully",
      claim,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ================= GET ALL CLAIMS =================

// ================= GET ALL CLAIMS =================

export const getClaims = async (req, res) => {

  try {

    const {
      search = "",
      status = "",
    } = req.query;

    const where = {};

    // Status Filter
    if (status) {

      where.status = status;

    }

    // Search by Policy Number
    if (search) {

      where.policy = {

        policyNumber: {

          contains: search,
          mode: "insensitive",

        },

      };

    }

    const claims = await prisma.claim.findMany({

      where,

      include: {

        policy: {

          include: {

            customer: {

              include: {

                user: true,

              },

            },

          },

        },

      },

      orderBy: {

        id: "desc",

      },

    });

    res.status(200).json({

      success: true,

      count: claims.length,

      claims,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ================= GET CLAIM BY ID =================

export const getClaimById = async (req, res) => {
  try {

    console.log("Params:", req.params);

    const id = Number(req.params.id);

    console.log("ID =", id);

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Claim ID",
      });
    }

    const claim = await prisma.claim.findUnique({

      where: {
        id,
      },

      include: {
        policy: {
          include: {
            customer: {
              include: {
                user: true,
              },
            },
          },
        },
      },

    });

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: "Claim not found",
      });
    }

    res.status(200).json({
      success: true,
      claim,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ================= UPDATE CLAIM =================

export const updateClaim = async (req, res) => {
  try {

    const { id } = req.params;
    const { status, claimAmount, reason } = req.body;

    const claim = await prisma.claim.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: "Claim not found",
      });
    }

    const updatedClaim = await prisma.claim.update({

      where: {
        id: Number(id),
      },

      data: {
        ...(status && { status }),
        ...(claimAmount !== undefined && {
          claimAmount: Number(claimAmount),
        }),
        ...(reason && { reason }),
      },

    });

    res.status(200).json({
      success: true,
      message: "Claim Updated Successfully",
      claim: updatedClaim,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ================= DELETE CLAIM =================

export const deleteClaim = async (req, res) => {
  try {

    const { id } = req.params;

    const claim = await prisma.claim.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: "Claim not found",
      });
    }

    await prisma.claim.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      success: true,
      message: "Claim Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ================= APPROVE CLAIM =================

export const approveClaim = async (req, res) => {
  try {

    const { id } = req.params;

    const claim = await prisma.claim.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: "Claim not found",
      });
    }

    const updatedClaim = await prisma.claim.update({
      where: {
        id: Number(id),
      },
      data: {
        status: "APPROVED",
      },
    });

    res.status(200).json({
      success: true,
      message: "Claim Approved Successfully",
      claim: updatedClaim,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ================= REJECT CLAIM =================

export const rejectClaim = async (req, res) => {
  try {

    const { id } = req.params;

    const claim = await prisma.claim.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: "Claim not found",
      });
    }

    const updatedClaim = await prisma.claim.update({
      where: {
        id: Number(id),
      },
      data: {
        status: "REJECTED",
      },
    });

    res.status(200).json({
      success: true,
      message: "Claim Rejected Successfully",
      claim: updatedClaim,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ================= PENDING CLAIMS =================

export const getPendingClaims = async (req, res) => {
  try {

    const claims = await prisma.claim.findMany({

      where: {
        status: "PENDING",
      },

      include: {
        policy: {
          include: {
            customer: {
              include: {
                user: true,
              },
            },
          },
        },
      },

      orderBy: {
        id: "desc",
      },

    });

    res.status(200).json({
      success: true,
      count: claims.length,
      claims,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};