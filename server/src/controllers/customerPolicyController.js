import prisma from "../config/prisma.js";

export const getMyPolicies = async (req, res) => {

  try {

    console.log("========== CUSTOMER POLICIES ==========");
    console.log("Logged User =>", req.user);

    const customer = await prisma.customer.findUnique({

      where: {
        userId: req.user.id,
      },

      include: {
        policies: true,
      },

    });

    console.log("Customer =>", customer);

    console.log("Customer ID =>", customer.id);

const policies = await prisma.policy.findMany({
  where: {
    customerId: customer.id,
  },
});

console.log("Policies From DB =>", policies);

    if (!customer) {

      return res.status(404).json({

        success: false,
        message: "Customer not found",

      });

    }

    console.log("Policies =>", customer.policies);

   res.status(200).json({
  success: true,
  policies,
});

  } catch (error) {

    console.log("Customer Policy Error =>", error);

    res.status(500).json({

      success: false,
      message: "Server Error",

    });

  }

};