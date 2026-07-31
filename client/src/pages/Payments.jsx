import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function Payments() {

  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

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

  const badge = (status) => {

    if (status === "PAID") return "bg-green-600";

    if (status === "PENDING") return "bg-yellow-500";

    return "bg-red-600";

  };

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Payments
        </h1>

        <Link
          to="/payments/add"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
        >
          + Add Payment
        </Link>

      </div>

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

      <div className="bg-white rounded shadow overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3">ID</th>
              <th className="p-3">Policy</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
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

                  <td className="p-3 whitespace-nowrap">
                    {payment.id}
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {payment.policy?.policyNumber}
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {payment.policy?.customer?.user?.name}
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    ₹ {Number(payment.amount).toLocaleString("en-IN")}
                  </td>

                  <td className="p-3">

                    <span
                      className={`${badge(payment.paymentStatus)} text-white px-3 py-1 rounded-full text-sm`}
                    >
                      {payment.paymentStatus}
                    </span>

                  </td>

                  <td className="p-3 whitespace-nowrap">

                    <div className="flex items-center gap-2">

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
                  colSpan="6"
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