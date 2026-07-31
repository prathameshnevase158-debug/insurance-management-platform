import ExcelJS from "exceljs";
import prisma from "../config/prisma.js";

export const downloadExcel = async (req, res) => {
  try {
    const workbook = new ExcelJS.Workbook();

    const worksheet = workbook.addWorksheet("Insurance Report");

    worksheet.columns = [
      { header: "Customer ID", key: "customerId", width: 15 },
      { header: "Customer Name", key: "customerName", width: 25 },
      { header: "Policy Number", key: "policyNumber", width: 20 },
      { header: "Policy Type", key: "policyType", width: 20 },
      { header: "Premium", key: "premiumAmount", width: 15 },
      { header: "Status", key: "status", width: 15 },
      { header: "Start Date", key: "startDate", width: 18 },
      { header: "End Date", key: "endDate", width: 18 },
    ];

    const policies = await prisma.policy.findMany({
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

    policies.forEach((policy) => {
      worksheet.addRow({
        customerId: policy.customer.id,
        customerName: policy.customer.user.name,
        policyNumber: policy.policyNumber,
        policyType: policy.policyType,
        premiumAmount: policy.premiumAmount,
        status: policy.status,
        startDate: policy.startDate.toLocaleDateString(),
        endDate: policy.endDate.toLocaleDateString(),
      });
    });

    worksheet.getRow(1).font = {
      bold: true,
    };

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      'attachment; filename="Insurance_Report.xlsx"'
    );

    await workbook.xlsx.write(res);

    res.end();

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Excel Download Failed",
    });
  }
};