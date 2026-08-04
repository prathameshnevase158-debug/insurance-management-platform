import prisma from "../config/prisma.js";

export const customerDashboard = async (req, res) => {

  try {

    console.log("====================================");
    console.log("Logged User ID :", req.user.id);

    const customer = await prisma.customer.findUnique({

      where: {
        userId: req.user.id,
      },

      include: {

        policies: true,

        documents: true,

      },

    });

    if (!customer) {

      return res.status(404).json({

        success: false,
        message: "Customer Not Found",

      });

    }

    console.log("Customer ID :", customer.id);

    const claims = await prisma.claim.count({

      where: {

        policy: {

          customerId: customer.id,

        },

      },

    });

    const payments = await prisma.premiumPayment.count({

      where: {

        policy: {

          customerId: customer.id,

        },

      },

    });

    console.log("Policies :", customer.policies.length);
    console.log("Claims :", claims);
    console.log("Payments :", payments);
    console.log("Documents :", customer.documents.length);
    console.log("====================================");

    res.json({

      success: true,

      dashboard: {

        totalPolicies: customer.policies.length,

        totalClaims: claims,

        totalPayments: payments,

        totalDocuments: customer.documents.length,

      },

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,
      message: "Server Error",

    });

  }

};