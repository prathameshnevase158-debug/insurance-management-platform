import prisma from "../config/prisma.js";
import { validationResult } from "express-validator";

export const createPolicy = async (req, res) => {
  try {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const {
      customerId,
      policyType,
      premiumAmount,
      startDate,
      endDate,
    } = req.body;

    const customer = await prisma.customer.findUnique({
      where: {
        id: Number(customerId),
      },
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    const lastPolicy = await prisma.policy.findFirst({
      orderBy: {
        id: "desc",
      },
    });

    const nextNumber = lastPolicy ? lastPolicy.id + 1 : 1;

    const policyNumber = `POL${String(nextNumber).padStart(4, "0")}`;

    const policy = await prisma.policy.create({
      data: {
        customerId: Number(customerId),
        policyType,
        policyNumber,
        premiumAmount: Number(premiumAmount),
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
    });

    res.status(201).json({
      success: true,
      message: "Policy Created Successfully",
      policy,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= GET ALL POLICIES =================

export const getPolicies = async (req, res) => {

  try {

    const {
      search = "",
      status = "",
    } = req.query;

    const where = {};

    // Search by Policy Number
    if (search) {

      where.policyNumber = {
        contains: search,
        mode: "insensitive",
      };

    }

    // Filter by Status
    if (status) {

      where.status = status;

    }

    const policies = await prisma.policy.findMany({

      where,

      include: {

        customer: {

          include: {

            user: true,

          },

        },

      },

      orderBy: {

        id: "desc",

      },

    });

    res.status(200).json({

      success: true,

      count: policies.length,

      policies,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ================= GET POLICY BY ID =================

export const getPolicyById = async (req, res) => {
  try {

    const { id } = req.params;

    const policy = await prisma.policy.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        customer: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!policy) {
      return res.status(404).json({
        success: false,
        message: "Policy not found",
      });
    }

    res.status(200).json({
      success: true,
      policy,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= UPDATE POLICY =================

export const updatePolicy = async (req, res) => {

  try {

    const { id } = req.params;

    const {
      policyType,
      premiumAmount,
      startDate,
      endDate,
      status,
    } = req.body;

    const policy = await prisma.policy.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!policy) {
      return res.status(404).json({
        success: false,
        message: "Policy not found",
      });
    }

    const updatedPolicy = await prisma.policy.update({
      where: {
        id: Number(id),
      },
      data: {
        ...(policyType && { policyType }),
        ...(premiumAmount !== undefined && {
          premiumAmount: Number(premiumAmount),
        }),
        ...(startDate && {
          startDate: new Date(startDate),
        }),
        ...(endDate && {
          endDate: new Date(endDate),
        }),
        ...(status && { status }),
      },
    });

    res.status(200).json({
      success: true,
      message: "Policy Updated Successfully",
      policy: updatedPolicy,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

// ================= DELETE POLICY =================

export const deletePolicy = async (req, res) => {

  try {

    const { id } = req.params;

    const policy = await prisma.policy.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!policy) {
      return res.status(404).json({
        success: false,
        message: "Policy not found",
      });
    }

    await prisma.policy.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      success: true,
      message: "Policy Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

// ================= RENEW POLICY =================

export const renewPolicy = async (req, res) => {
  try {

    const { id } = req.params;
    const { endDate } = req.body;

    const policy = await prisma.policy.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!policy) {
      return res.status(404).json({
        success: false,
        message: "Policy not found",
      });
    }

    const updatedPolicy = await prisma.policy.update({
      where: {
        id: Number(id),
      },
      data: {
        endDate: new Date(endDate),
        status: "ACTIVE",
      },
    });

    res.status(200).json({
      success: true,
      message: "Policy Renewed Successfully",
      policy: updatedPolicy,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ================= CANCEL POLICY =================

export const cancelPolicy = async (req, res) => {

  try {

    const { id } = req.params;

    const policy = await prisma.policy.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!policy) {
      return res.status(404).json({
        success: false,
        message: "Policy not found",
      });
    }

    const updatedPolicy = await prisma.policy.update({
      where: {
        id: Number(id),
      },
      data: {
        status: "CANCELLED",
      },
    });

    res.status(200).json({
      success: true,
      message: "Policy Cancelled Successfully",
      policy: updatedPolicy,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

// ================= EXPIRING POLICIES =================

export const getExpiringPolicies = async (req, res) => {

  try {

    const today = new Date();

    const next30Days = new Date();
    next30Days.setDate(today.getDate() + 30);

    // Expired Policies
    const expiredPolicies = await prisma.policy.findMany({

      where: {
        endDate: {
          lt: today,
        },
      },

      include: {
        customer: {
          include: {
            user: true,
          },
        },
      },

      orderBy: {
        endDate: "asc",
      },

    });

    // Expiring Soon Policies
    const expiringSoon = await prisma.policy.findMany({

      where: {
        endDate: {
          gte: today,
          lte: next30Days,
        },
      },

      include: {
        customer: {
          include: {
            user: true,
          },
        },
      },

      orderBy: {
        endDate: "asc",
      },

    });

    res.status(200).json({

      success: true,

      expiredCount: expiredPolicies.length,

      expiringSoonCount: expiringSoon.length,

      expiredPolicies,

      expiringSoon,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

export const getPolicyNotifications = async (req, res) => {
  try {

    const today = new Date();

    const next7Days = new Date();
    next7Days.setDate(today.getDate() + 7);

    const expiredPolicies = await prisma.policy.findMany({
      where: {
        endDate: {
          lt: today,
        },
      },
      include: {
        customer: {
          include: {
            user: true,
          },
        },
      },
      orderBy: {
        endDate: "asc",
      },
    });

    const expiringSoon = await prisma.policy.findMany({
      where: {
        endDate: {
          gte: today,
          lte: next7Days,
        },
      },
      include: {
        customer: {
          include: {
            user: true,
          },
        },
      },
      orderBy: {
        endDate: "asc",
      },
    });

    res.status(200).json({
      success: true,
      expiredCount: expiredPolicies.length,
      expiringSoonCount: expiringSoon.length,
      expiredPolicies,
      expiringSoon,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};