import { useEffect, useState } from "react";
import CustomerLayout from "../../layouts/CustomerLayout";
import customerApi from "../../services/customerApi";

function MyPayments() {

  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {

    try {

      const res = await customerApi.get("/customer/payments");

      setPayments(res.data.payments || []);

    } catch (error) {

      console.log(error);

      alert("Failed to Load Payments");

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <CustomerLayout>

        <h1 className="text-2xl font-bold">
          Loading...
        </h1>

      </CustomerLayout>

    );

  }

  return (

    <CustomerLayout>

      <div className="mb-6">

        <h1 className="text-3xl font-bold">

          My Payments

        </h1>

      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>

              <th className="p-4">Policy</th>

              <th className="p-4">Amount</th>

              <th className="p-4">Status</th>

              <th className="p-4">Payment Date</th>

            </tr>

          </thead>

          <tbody>

            {payments.length === 0 ? (

              <tr>

                <td
                  colSpan="4"
                  className="text-center p-6"
                >

                  No Payments Found

                </td>

              </tr>

            ) : (

              payments.map((payment) => (

                <tr
                  key={payment.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">

                    {payment.policy.policyNumber}

                  </td>

                  <td className="p-4">

                    ₹ {payment.amount}

                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-white ${
                        payment.paymentStatus === "PAID"
                          ? "bg-green-600"
                          : "bg-yellow-500"
                      }`}
                    >

                      {payment.paymentStatus}

                    </span>

                  </td>

                  <td className="p-4">

                    {new Date(payment.createdAt).toLocaleDateString()}

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </CustomerLayout>

  );

}

export default MyPayments;