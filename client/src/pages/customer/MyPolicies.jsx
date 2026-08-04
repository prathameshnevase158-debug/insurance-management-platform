import { useEffect, useState } from "react";
import CustomerLayout from "../../layouts/CustomerLayout";
import customerApi from "../../services/customerApi";

function MyPolicies() {

  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPolicies();
  }, []);

  const loadPolicies = async () => {

    try {

const res = await customerApi.get("/customer/policies");

      setPolicies(res.data.policies || []);

    } catch (error) {

      console.log(error);

      alert("Failed to Load Policies");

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

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">

          My Policies

        </h1>

      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>

              <th className="p-4 text-left">
                Policy Number
              </th>

              <th className="p-4 text-left">
                Policy Type
              </th>

              <th className="p-4 text-left">
                Premium
              </th>

              <th className="p-4 text-left">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {policies.length === 0 ? (

              <tr>

                <td
                  colSpan="4"
                  className="text-center p-6"
                >

                  No Policies Found

                </td>

              </tr>

            ) : (

              policies.map((policy) => (

                <tr
                  key={policy.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">

                    {policy.policyNumber}

                  </td>

                  <td className="p-4">

                    {policy.policyType}

                  </td>

                  <td className="p-4">

                    ₹ {policy.premiumAmount}

                  </td>

                  <td className="p-4">

                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">

                      {policy.status}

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

export default MyPolicies;