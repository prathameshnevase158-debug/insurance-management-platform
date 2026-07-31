import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

function Reports() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const res = await api.get("/reports");
      setReport(res.data.reports);
    } catch (err) {
      console.log(err);
      alert("Failed to Load Reports");
    }
  };

  // ================= DOWNLOAD PDF =================

  const downloadPDF = async () => {
    try {
      const response = await api.get("/pdf", {
        responseType: "blob",
      });

      const file = new Blob([response.data], {
        type: "application/pdf",
      });

      const url = window.URL.createObjectURL(file);

      const link = document.createElement("a");

      link.href = url;
      link.download = "Insurance_Report.pdf";

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.log(error);
      alert("PDF Download Failed");
    }
  };

  // ================= DOWNLOAD EXCEL =================

  const downloadExcel = async () => {
    try {
      const response = await api.get("/excel", {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");

      link.href = url;
      link.setAttribute(
        "download",
        "Insurance_Report.xlsx"
      );

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.log(error);
      alert("Excel Download Failed");
    }
  };

  if (!report) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center h-[70vh]">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
        </div>
      </MainLayout>
    );
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
  };

  const policyChart = {
    labels: ["Active", "Expired", "Cancelled"],
    datasets: [
      {
        label: "Policies",
        data: [
          report.activePolicies,
          report.expiredPolicies,
          report.cancelledPolicies,
        ],
        backgroundColor: [
          "#22c55e",
          "#f59e0b",
          "#ef4444",
        ],
      },
    ],
  };

  const claimChart = {
    labels: ["Approved", "Pending", "Rejected"],
    datasets: [
      {
        data: [
          report.approvedClaims,
          report.pendingClaims,
          report.rejectedClaims,
        ],
        backgroundColor: [
          "#16a34a",
          "#facc15",
          "#dc2626",
        ],
      },
    ],
  };

  const paymentChart = {
    labels: ["Paid", "Pending", "Failed"],
    datasets: [
      {
        label: "Payments",
        data: [
          report.paidPayments,
          report.pendingPayments,
          report.failedPayments,
        ],
        backgroundColor: [
          "#2563eb",
          "#eab308",
          "#dc2626",
        ],
      },
    ],
  };

  return (
    <MainLayout>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Reports & Analytics
        </h1>

        <div className="flex gap-3">

          <button
            onClick={downloadExcel}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow"
          >
            📊 Download Excel
          </button>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">

        <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg">
          <h3>Total Customers</h3>
          <p className="text-4xl font-bold mt-2">
            {report.totalCustomers}
          </p>
        </div>

        <div className="bg-green-600 text-white p-6 rounded-xl shadow-lg">
          <h3>Total Policies</h3>
          <p className="text-4xl font-bold mt-2">
            {report.totalPolicies}
          </p>
        </div>

        <div className="bg-emerald-700 text-white p-6 rounded-xl shadow-lg">
          <h3>Active Policies</h3>
          <p className="text-4xl font-bold mt-2">
            {report.activePolicies}
          </p>
        </div>

        <div className="bg-purple-600 text-white p-6 rounded-xl shadow-lg">
          <h3>Total Claims</h3>
          <p className="text-4xl font-bold mt-2">
            {report.totalClaims}
          </p>
        </div>

        <div className="bg-red-600 text-white p-6 rounded-xl shadow-lg">
          <h3>Total Payments</h3>
          <p className="text-4xl font-bold mt-2">
            {report.totalPayments}
          </p>
        </div>

        <div className="bg-orange-600 text-white p-6 rounded-xl shadow-lg">
          <h3>Premium Collection</h3>
          <p className="text-3xl font-bold mt-2">
            ₹{" "}
            {Number(report.premiumCollection || 0).toLocaleString("en-IN")}
          </p>
        </div>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl font-bold text-center mb-5">
            Policy Statistics
          </h2>

          <div className="h-80">
            <Bar data={policyChart} options={options} />
          </div>

        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl font-bold text-center mb-5">
            Claim Status
          </h2>

          <div className="h-80">
            <Pie data={claimChart} options={options} />
          </div>

        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 xl:col-span-2">

          <h2 className="text-xl font-bold text-center mb-5">
            Payment Status
          </h2>

          <div className="h-96">
            <Bar data={paymentChart} options={options} />
          </div>

        </div>

      </div>

    </MainLayout>
  );
}

export default Reports;