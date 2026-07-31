import prisma from "../config/prisma.js";

export const getReports = async (req, res) => {
    try {
        const totalCustomers = await prisma.customer.count();

        const totalPolicies = await prisma.policy.count();

        const activePolicies = await prisma.policy.count({
            where: {
                status: "ACTIVE",
            },
        });

        const expiredPolicies = await prisma.policy.count({
            where: {
                status: "EXPIRED",
            },
        });

        const cancelledPolicies = await prisma.policy.count({
            where: {
                status: "CANCELLED",
            },
        });

        const totalClaims = await prisma.claim.count();

        const approvedClaims = await prisma.claim.count({
            where: {
                status: "APPROVED",
            },
        });

        const pendingClaims = await prisma.claim.count({
            where: {
                status: "PENDING",
            },
        });

        const rejectedClaims = await prisma.claim.count({
            where: {
                status: "REJECTED",
            },
        });

        const totalPayments = await prisma.premiumPayment.count();

        const paidPayments = await prisma.premiumPayment.count({
            where: {
                paymentStatus: "PAID",
            },
        });

        const pendingPayments = await prisma.premiumPayment.count({
            where: {
                paymentStatus: "PENDING",
            },
        });

        const failedPayments = await prisma.premiumPayment.count({
            where: {
                paymentStatus: "FAILED",
            },
        });

        const premiumCollection =
            await prisma.premiumPayment.aggregate({
                _sum: {
                    amount: true,
                },
                where: {
                    paymentStatus: "PAID",
                },
            });

        res.status(200).json({
            success: true,

            reports: {
                totalCustomers,

                totalPolicies,
                activePolicies,
                expiredPolicies,
                cancelledPolicies,

                totalClaims,
                approvedClaims,
                pendingClaims,
                rejectedClaims,

                totalPayments,
                paidPayments,
                pendingPayments,
                failedPayments,

                premiumCollection:
                    premiumCollection._sum.amount || 0,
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