import prisma from "../config/prisma.js";

export const getDashboard = async (req, res) => {
  try {

    const totalCustomers = await prisma.customer.count();

    const totalPolicies = await prisma.policy.count();

    const totalClaims = await prisma.claim.count();

    const totalPayments = await prisma.premiumPayment.count();

    const activePolicies = await prisma.policy.count({
      where: {
        status: "ACTIVE",
      },
    });

    const pendingClaims = await prisma.claim.count({
      where: {
        status: "PENDING",
      },
    });

    res.status(200).json({
      success: true,
      dashboard: {
        totalCustomers,
        totalPolicies,
        totalClaims,
        totalPayments,
        activePolicies,
        pendingClaims,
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