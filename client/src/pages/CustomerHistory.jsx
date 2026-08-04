import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function CustomerHistory() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await api.get(`/customers/${id}/history`);
      setCustomer(res.data.customer);
    } catch (err) {
      console.log(err);
      alert("Failed to load customer history");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="p-6 text-xl font-semibold">
          Loading...
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>

      <div className="p-6">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-3xl font-bold">
            Customer History
          </h1>

          <button
            onClick={() => navigate(-1)}
            className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded"
          >
            ← Back
          </button>

        </div>

        {/* Customer Details */}

        <div className="bg-white shadow rounded-lg p-6 mb-6">

          <h2 className="text-2xl font-bold mb-4">
            Customer Details
          </h2>

          <div className="grid grid-cols-2 gap-4">

            <p>
              <strong>Name :</strong> {customer.user.name}
            </p>

            <p>
              <strong>Email :</strong> {customer.user.email}
            </p>

            <p>
              <strong>Phone :</strong> {customer.phone}
            </p>

            <p>
              <strong>Address :</strong> {customer.address}
            </p>

          </div>

        </div>

        {/* Policies */}

        <div className="bg-white shadow rounded-lg p-6">

          <h2 className="text-2xl font-bold mb-4">
            Policies
          </h2>

          {customer.policies.length === 0 ? (

            <p>No Policies Found</p>

          ) : (

            <table className="w-full border">

              <thead className="bg-gray-100">

                <tr>

                  <th className="border p-3">Policy No</th>
                  <th className="border p-3">Status</th>
                  <th className="border p-3">Premium</th>
                  <th className="border p-3">Claims</th>
                  <th className="border p-3">Payments</th>

                </tr>

              </thead>

              <tbody>

                {customer.policies.map((policy) => (

                  <tr key={policy.id}>

                    <td className="border p-3">
                      {policy.policyNumber}
                    </td>

                    <td className="border p-3">
                      {policy.status}
                    </td>

                    <td className="border p-3">
                      ₹ {policy.premiumAmount}
                    </td>

                    <td className="border p-3 text-center">
                      {policy.claims.length}
                    </td>

                    <td className="border p-3 text-center">
                      {policy.payments.length}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </div>

    </MainLayout>
  );
}

export default CustomerHistory;