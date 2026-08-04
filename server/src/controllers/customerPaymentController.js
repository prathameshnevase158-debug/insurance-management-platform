import prisma from "../config/prisma.js";

// ================= GET MY PAYMENTS =================

export const getMyPayments = async (req, res) => {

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

    const payments = await prisma.premiumPayment.findMany({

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