import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CustomerLayout from "../../layouts/CustomerLayout";
import customerApi from "../../services/customerApi";

function MyClaims() {

  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClaims();
  }, []);

  const loadClaims = async () => {

    try {

      const res = await customerApi.get("/customer/claims");

      setClaims(res.data.claims || []);

    } catch (error) {

      console.log(error);

      alert("Failed to Load Claims");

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
    My Claims
  </h1>

</div>

      <div className="bg-white shadow rounded-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>

              <th className="p-4">Policy</th>

              <th className="p-4">Amount</th>

              <th className="p-4">Reason</th>

              <th className="p-4">Status</th>

            </tr>

          </thead>

          <tbody>

            {claims.length === 0 ? (

              <tr>

                <td
                  colSpan="4"
                  className="text-center p-6"
                >

                  No Claims Found

                </td>

              </tr>

            ) : (

              claims.map((claim) => (

                <tr
                  key={claim.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">

                    {claim.policy.policyNumber}

                  </td>

                  <td className="p-4">

                    ₹ {claim.claimAmount}

                  </td>

                  <td className="p-4">

                    {claim.reason}

                  </td>

                  <td className="p-4">

                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">

                      {claim.status}

                    </span>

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

export default MyClaims;