import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function Policies() {

  const [policies, setPolicies] = useState([]);
const [loading, setLoading] = useState(true);

const [search, setSearch] = useState("");
const [statusFilter, setStatusFilter] = useState("");


useEffect(() => {
  fetchPolicies();
}, [search, statusFilter]); 

  const fetchPolicies = async () => {
  try {
    setLoading(true);

    const res = await api.get("/policies", {
      params: {
        search,
        status: statusFilter,
      },
    });

    setPolicies(res.data.policies || []);
  } catch (err) {
    console.log(err);
    alert("Failed to load policies");
  } finally {
    setLoading(false);
  }
};

  const deletePolicy = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this policy?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/policies/${id}`);

    alert("Policy Deleted Successfully");

    fetchPolicies();
  } catch (err) {
    console.log(err);

    alert(err.response?.data?.message || "Delete Failed");
  }
};

  const renewPolicy = async (id) => {
  const endDate = prompt("Enter New End Date (YYYY-MM-DD)");

  if (!endDate) return;

  try {
    await api.put(`/policies/${id}/renew`, {
      endDate,
    });

    alert("Policy Renewed Successfully");

    fetchPolicies();
  } catch (err) {
    console.log(err);

    alert(err.response?.data?.message || "Renew Failed");
  }
};

  const cancelPolicy = async (id) => {
  const confirmCancel = window.confirm(
    "Are you sure you want to cancel this policy?"
  );

  if (!confirmCancel) return;

  try {
    await api.put(`/policies/${id}/cancel`);

    alert("Policy Cancelled Successfully");

    fetchPolicies();
  } catch (err) {
    console.log(err);

    alert(err.response?.data?.message || "Cancel Failed");
  }
};

  const statusColor = (status) => {
  switch (status) {
    case "ACTIVE":
      return "bg-green-600";

    case "EXPIRED":
      return "bg-yellow-500";

    case "CANCELLED":
      return "bg-red-600";

    default:
      return "bg-gray-500";
  }
};

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Policies
        </h1>

        <Link
          to="/policies/add"
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          + Add Policy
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
          <option value="ACTIVE">ACTIVE</option>
          <option value="EXPIRED">EXPIRED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>

      </div>

      <div className="bg-white rounded shadow overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3">ID</th>
              <th className="p-3">Policy No</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Type</th>
              <th className="p-3">Premium</th>
              <th className="p-3">Policy Duration</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>

            </tr>

          </thead>

          <tbody>

  {policies.length > 0 ? (

    policies.map((policy) => (

      <tr
        key={policy.id}
        className="border-t hover:bg-gray-50"
      >

        <td className="p-3 whitespace-nowrap">
          {policy.id}
        </td>

        <td className="p-3 font-semibold whitespace-nowrap">
          {policy.policyNumber}
        </td>

        <td className="p-3 whitespace-nowrap">
          {policy.customer?.user?.name}
        </td>

        <td className="p-3 whitespace-nowrap">
          {policy.policyType}
        </td>

        <td className="p-3 whitespace-nowrap">
          ₹ {Number(policy.premiumAmount).toLocaleString("en-IN")}
        </td>

        <td className="p-3 whitespace-nowrap">
          {new Date(policy.startDate).toLocaleDateString("en-GB")}
          <span className="mx-2 text-gray-500">→</span>
          {new Date(policy.endDate).toLocaleDateString("en-GB")}
        </td>

        <td className="p-3 whitespace-nowrap">
          <span
            className={`${statusColor(policy.status)} text-white px-3 py-1 rounded-full text-sm`}
          >
            {policy.status}
          </span>
        </td>

        <td className="p-3 whitespace-nowrap">

          <div className="flex items-center gap-2">

            <Link
              to={`/policies/edit/${policy.id}`}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded whitespace-nowrap"
            >
              Edit
            </Link>

            <button
              onClick={() => renewPolicy(policy.id)}
              className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded whitespace-nowrap"
            >
              Renew
            </button>

            {policy.status !== "CANCELLED" && (
              <button
                onClick={() => cancelPolicy(policy.id)}
                className="bg-gray-700 hover:bg-gray-800 text-white px-3 py-1 rounded whitespace-nowrap"
              >
                Cancel
              </button>
            )}

            <button
              onClick={() => deletePolicy(policy.id)}
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded whitespace-nowrap"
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
        colSpan="8"
        className="text-center p-8"
      >
        No Policies Found
      </td>

    </tr>

  )}

</tbody>

        </table>

      </div>

    </MainLayout>

  );

}

export default Policies;