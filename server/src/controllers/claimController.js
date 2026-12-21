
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
      where: { id: Number(policyId) },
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
        ...(req.user.role === "AGENT" && {
          assignedAgentId: req.user.id,
        }),
      },
    });

    return res.status(201).json({
      success: true,
      message: "Claim Created Successfully",
      claim,
    });
  } catch (error) {
    console.error("Create Claim Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= GET ALL CLAIMS =================

export const getClaims = async (req, res) => {
  try {
    const { search = "", status = "" } = req.query;

    const where = {};

    if (req.user.role === "AGENT") {
      where.assignedAgentId = req.user.id;
    }

    if (status) {
      where.status = status;
    }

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
                user: {
                  select: {
                    id: true,
                    name: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: { id: "desc" },
    });

    return res.status(200).json({
      success: true,
      count: claims.length,
      claims,
    });
  } catch (error) {
    console.error("Get Claims Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= GET CLAIM BY ID =================

export const getClaimById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid Claim ID",
      });
    }

    const where = { id };

    if (req.user.role === "AGENT") {
      where.assignedAgentId = req.user.id;
    }

    const claim = await prisma.claim.findFirst({
      where,
      include: {
        policy: {
          include: {
            customer: {
              include: {
                user: {
                  select: {
                    id: true,
                    name: true,
                    email: true,
                  },
                },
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

    return res.status(200).json({
      success: true,
      claim,
    });
  } catch (error) {
    console.error("Get Claim By ID Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= UPDATE CLAIM =================

export const updateClaim = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { status, claimAmount, reason } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid Claim ID",
      });
    }

    if (
      req.user.role === "AGENT" &&
      status !== undefined
    ) {
      return res.status(403).json({
        success: false,
        message: "Agents must use approve or reject actions to change claim status",
      });
    }

    const where = { id };

    if (req.user.role === "AGENT") {
      where.assignedAgentId = req.user.id;
    }

    const claim = await prisma.claim.findFirst({ where });

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: "Claim not found",
      });
    }

    const updatedClaim = await prisma.claim.update({
      where: { id },
      data: {
        ...(req.user.role === "ADMIN" &&
          status !== undefined && { status }),
        ...(claimAmount !== undefined && {
          claimAmount: Number(claimAmount),
        }),
        ...(reason !== undefined && { reason }),
      },
    });

    return res.status(200).json({
      success: true,
      message: "Claim Updated Successfully",
      claim: updatedClaim,
    });
  } catch (error) {
    console.error("Update Claim Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= DELETE CLAIM =================

export const deleteClaim = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid Claim ID",
      });
    }

    const claim = await prisma.claim.findUnique({
      where: { id },
    });

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: "Claim not found",
      });
    }

    await prisma.claim.delete({
      where: { id },
    });

    return res.status(200).json({
      success: true,
      message: "Claim Deleted Successfully",
    });
  } catch (error) {
    console.error("Delete Claim Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= APPROVE CLAIM =================

export const approveClaim = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid Claim ID",
      });
    }

    const where = { id };

    if (req.user.role === "AGENT") {
      where.assignedAgentId = req.user.id;
    }

    const claim = await prisma.claim.findFirst({ where });

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: "Claim not found or not assigned to you",
      });
    }

    if (claim.status !== "PENDING") {
      return res.status(400).json({
        success: false,
        message: "Only pending claims can be approved",
      });
    }

    const updatedClaim = await prisma.claim.update({
      where: { id },
      data: { status: "APPROVED" },
    });

    return res.status(200).json({
      success: true,
      message: "Claim Approved Successfully",
      claim: updatedClaim,
    });
  } catch (error) {
    console.error("Approve Claim Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= REJECT CLAIM =================

export const rejectClaim = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid Claim ID",
      });
    }

    const where = { id };

    if (req.user.role === "AGENT") {
      where.assignedAgentId = req.user.id;
    }

    const claim = await prisma.claim.findFirst({ where });

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: "Claim not found or not assigned to you",
      });
    }

    if (claim.status !== "PENDING") {
      return res.status(400).json({
        success: false,
        message: "Only pending claims can be rejected",
      });
    }

    const updatedClaim = await prisma.claim.update({
      where: { id },
      data: { status: "REJECTED" },
    });

    return res.status(200).json({
      success: true,
      message: "Claim Rejected Successfully",
      claim: updatedClaim,
    });
  } catch (error) {
    console.error("Reject Claim Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= PENDING CLAIMS =================

export const getPendingClaims = async (req, res) => {
  try {
    const where = {
      status: "PENDING",
    };

    if (req.user.role === "AGENT") {
      where.assignedAgentId = req.user.id;
    }

    const claims = await prisma.claim.findMany({
      where,
      include: {
        policy: {
          include: {
            customer: {
              include: {
                user: {
                  select: {
                    id: true,
                    name: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: { id: "desc" },
    });

    return res.status(200).json({
      success: true,
      count: claims.length,
      claims,
    });
  } catch (error) {
    console.error("Get Pending Claims Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= ASSIGN CLAIM TO AGENT =================

export const assignClaim = async (req, res) => {
  try {
    const claimId = Number(req.params.id);
    const agentId = Number(req.body.agentId);

    if (
      !Number.isInteger(claimId) ||
      claimId <= 0 ||
      !Number.isInteger(agentId) ||
      agentId <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid claim ID and agent ID are required",
      });
    }

    const [claim, agent] = await Promise.all([
      prisma.claim.findUnique({
        where: { id: claimId },
      }),
      prisma.user.findUnique({
        where: { id: agentId },
      }),
    ]);

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: "Claim not found",
      });
    }

    if (!agent || agent.role !== "AGENT") {
      return res.status(404).json({
        success: false,
        message: "Agent not found",
      });
    }

    const updatedClaim = await prisma.claim.update({
      where: { id: claimId },
      data: { assignedAgentId: agentId },
    });

    return res.status(200).json({
      success: true,
      message: "Claim assigned successfully",
      claim: updatedClaim,
    });
  } catch (error) {
    console.error("Assign Claim Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
