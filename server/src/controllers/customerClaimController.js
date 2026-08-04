import prisma from "../config/prisma.js";

// ================= GET MY CLAIMS =================

export const getMyClaims = async (req, res) => {

  try {

    const customer = await prisma.customer.findUnique({

      where: {
        userId: req.user.id,
      },

    });

    if (!customer) {

      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });

    }

    const claims = await prisma.claim.findMany({

      where: {

        policy: {

          customerId: customer.id,

        },

      },

      include: {

        policy: true,

      },

      orderBy: {

        id: "desc",

      },

    });

    res.json({

      success: true,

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

// ================= CREATE CLAIM =================

export const createMyClaim = async (req, res) => {

  try {

    const customer = await prisma.customer.findUnique({

      where: {

        userId: req.user.id,

      },

    });

    if (!customer) {

      return res.status(404).json({

        success: false,
        message: "Customer not found",

      });

    }

    const {

      policyId,
      claimAmount,
      reason,

    } = req.body;

    const policy = await prisma.policy.findFirst({

      where: {

        id: Number(policyId),

        customerId: customer.id,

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

        policyId: policy.id,

        claimAmount: Number(claimAmount),

        reason,

      },

    });

    res.status(201).json({

      success: true,

      message: "Claim Submitted Successfully",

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