import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function Payments() {
  // ================= STATE =================

  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // ================= LOAD PAYMENTS =================

  useEffect(() => {
    loadPayments();
  }, [search, statusFilter]);

  const loadPayments = async () => {
    try {
      const res = await api.get("/payments", {
        params: {
          search,
          status: statusFilter,
        },
      });

      setPayments(res.data.payments || []);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= DELETE PAYMENT =================

  const deletePayment = async (id) => {
    if (!window.confirm("Delete Payment?")) return;

    try {
      await api.delete(`/payments/${id}`);

      alert("Payment Deleted Successfully");

      loadPayments();
    } catch (err) {
      console.log(err);

      alert(err.response?.data?.message || "Delete Failed");
    }
  };

  // ================= MARK PAYMENT PAID =================

  const markPaid = async (id) => {
    try {
      await api.put(`/payments/${id}/paid`);

      alert("Payment Marked as Paid");

      loadPayments();
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  // ================= STATUS BADGE =================

  const badge = (status) => {
    if (status === "PAID") return "bg-green-600";

    if (status === "PENDING") return "bg-yellow-500";

    return "bg-red-600";
  };

  // ================= UI =================

  return (
    <MainLayout>
      {/* Header */}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Payments</h1>

        <Link
          to="/payments/add"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
        >
          + Add Payment
        </Link>
      </div>

      {/* Search */}

      <div className="flex gap-4 mb-5">
        <input
          type="text"
          placeholder="Search Policy Number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-4 py-2 w-80"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded px-4 py-2"
        >
          <option value="">All Status</option>
          <option value="PAID">PAID</option>
          <option value="PENDING">PENDING</option>
          <option value="FAILED">FAILED</option>
        </select>
      </div>

      {/* Table */}

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Policy</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3">Due Date</th>
              <th className="p-3">Payment Date</th>
              <th className="p-3">Alert</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {payments.length > 0 ? (
              payments.map((payment) => (
                <tr
                  key={payment.id}
                  className="border-t hover:bg-gray-50"
                >
                  {/* ID */}

                  <td className="p-3">
                    {payment.id}
                  </td>

                  {/* Policy */}

                  <td className="p-3">
                    {payment.policy?.policyNumber}
                  </td>

                  {/* Customer */}

                  <td className="p-3">
                    {payment.policy?.customer?.user?.name}
                  </td>

                  {/* Amount */}

                  <td className="p-3">
                    ₹ {Number(payment.amount).toLocaleString("en-IN")}
                  </td>

                  {/* Status */}

                  <td className="p-3">
                    <span
                      className={`${badge(
                        payment.paymentStatus
                      )} text-white px-3 py-1 rounded-full text-sm`}
                    >
                      {payment.paymentStatus}
                    </span>
                  </td>

                  {/* Due Date */}

                  <td className="p-3">
                    {payment.dueDate
                      ? new Date(payment.dueDate).toLocaleDateString("en-GB")
                      : "-"}
                  </td>

                  {/* Payment Date */}

                  <td className="p-3">
                    {payment.paymentDate
                      ? new Date(payment.paymentDate).toLocaleDateString("en-GB")
                      : "-"}
                  </td>

                  {/* Alert */}

                  <td className="p-3">
                    {payment.paymentStatus !== "PAID" &&
                    payment.dueDate &&
                    new Date(payment.dueDate) < new Date() ? (
                      <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs">
                        OVERDUE
                      </span>
                    ) : (
                      <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs">
                        OK
                      </span>
                    )}
                  </td>

                  {/* Actions */}

                  <td className="p-3">
                    <div className="flex gap-2 flex-wrap">
                      <Link
                        to={`/payments/view/${payment.id}`}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
                      >
                        View
                      </Link>

                      <Link
                        to={`/payments/edit/${payment.id}`}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </Link>

                      {payment.paymentStatus !== "PAID" && (
                        <button
                          onClick={() => markPaid(payment.id)}
                          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                        >
                          Mark Paid
                        </button>
                      )}

                      <button
                        onClick={() => deletePayment(payment.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="9"
                  className="text-center p-8"
                >
                  No Payments Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}

export default Payments;