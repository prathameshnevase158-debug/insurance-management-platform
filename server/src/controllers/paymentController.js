import prisma from "../config/prisma.js";
import { validationResult } from "express-validator";

// ================= CREATE PAYMENT =================

export const createPayment = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { policyId, amount, paymentStatus } = req.body;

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

    const payment = await prisma.premiumPayment.create({
      data: {
        policyId: Number(policyId),
        amount: Number(amount),
        paymentStatus,
      },
    });

    res.status(201).json({
      success: true,
      message: "Payment Created Successfully",
      payment,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= GET ALL PAYMENTS =================

export const getPayments = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      search,
    } = req.query;

    const currentPage = Number(page);
    const pageSize = Number(limit);

    const where = {};

    if (status) {
      where.paymentStatus = status;
    }

    if (search) {
      where.policy = {
        policyNumber: {
          contains: search,
          mode: "insensitive",
        },
      };
    }

    const totalRecords = await prisma.premiumPayment.count({
      where,
    });

    const payments = await prisma.premiumPayment.findMany({
      where,

      skip: (currentPage - 1) * pageSize,

      take: pageSize,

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
      currentPage,
      totalPages: Math.ceil(totalRecords / pageSize),
      totalRecords,
      count: payments.length,
      payments,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= GET PAYMENT BY ID =================

export const getPaymentById = async (req, res) => {
  try {
    const { id } = req.params;

    const payment = await prisma.premiumPayment.findUnique({
      where: {
        id: Number(id),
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

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    res.status(200).json({
      success: true,
      payment,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= UPDATE PAYMENT =================

export const updatePayment = async (req, res) => {
  try {
    const { id } = req.params;

    const { amount, paymentStatus } = req.body;

    const payment = await prisma.premiumPayment.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    const updatedPayment = await prisma.premiumPayment.update({
      where: {
        id: Number(id),
      },

      data: {
        ...(amount !== undefined && {
          amount: Number(amount),
        }),

        ...(paymentStatus && {
          paymentStatus,
        }),
      },
    });

    res.status(200).json({
      success: true,
      message: "Payment Updated Successfully",
      payment: updatedPayment,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= DELETE PAYMENT =================

export const deletePayment = async (req, res) => {
  try {
    const { id } = req.params;

    const payment = await prisma.premiumPayment.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    await prisma.premiumPayment.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      success: true,
      message: "Payment Deleted Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= MARK PAYMENT AS PAID =================

export const markPaymentPaid = async (req, res) => {
  try {
    const { id } = req.params;

    const payment = await prisma.premiumPayment.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    const updatedPayment = await prisma.premiumPayment.update({
      where: {
        id: Number(id),
      },
      data: {
        paymentStatus: "PAID",
      },
    });

    res.status(200).json({
      success: true,
      message: "Payment marked as PAID",
      payment: updatedPayment,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};