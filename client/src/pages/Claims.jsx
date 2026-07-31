import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function Claims() {
  const [claims, setClaims] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchClaims();
  }, [search, statusFilter]);

  const fetchClaims = async () => {
    try {
      setLoading(true);

      const res = await api.get("/claims", {
        params: {
          search,
          status: statusFilter,
        },
      });

      setClaims(res.data.claims || []);
    } catch (err) {
      console.log(err);
      alert("Failed to Load Claims");
    } finally {
      setLoading(false);
    }
  };

  const approveClaim = async (id) => {
    if (!window.confirm("Approve this Claim?")) return;

    try {
      await api.put(`/claims/${id}/approve`);
      alert("Claim Approved Successfully");
      fetchClaims();
    } catch (err) {
      alert(err.response?.data?.message || "Approval Failed");
    }
  };

  const rejectClaim = async (id) => {
    if (!window.confirm("Reject this Claim?")) return;

    try {
      await api.put(`/claims/${id}/reject`);
      alert("Claim Rejected Successfully");
      fetchClaims();
    } catch (err) {
      alert(err.response?.data?.message || "Reject Failed");
    }
  };

  const deleteClaim = async (id) => {
    if (!window.confirm("Delete this Claim?")) return;

    try {
      await api.delete(`/claims/${id}`);
      alert("Claim Deleted Successfully");
      fetchClaims();
    } catch (err) {
      alert(err.response?.data?.message || "Delete Failed");
    }
  };

  const badgeColor = (status) => {
    switch (status) {
      case "APPROVED":
        return "bg-green-600";

      case "REJECTED":
        return "bg-red-600";

      default:
        return "bg-yellow-500";
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center h-[70vh]">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Claims
        </h1>

        <div className="flex gap-3">

          <button
            onClick={fetchClaims}
            className="bg-gray-700 hover:bg-gray-800 text-white px-5 py-2 rounded"
          >
            Refresh
          </button>

          <Link
            to="/claims/add"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
          >
            + Add Claim
          </Link>

        </div>

      </div>

      <div className="bg-blue-600 text-white rounded-lg p-5 mb-6 shadow">
        <h2 className="text-lg">
          Total Claims
        </h2>

        <p className="text-4xl font-bold">
          {claims.length}
        </p>
      </div>

      <div className="flex gap-4 mb-5">

        <input
          type="text"
          placeholder="Search Customer / Policy Number..."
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
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>

      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3">ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Policy</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Reason</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>

            </tr>

          </thead>

          <tbody>
   {claims.length > 0 ? (
  claims.map((claim) => (
    <tr
      key={claim.id}
      className="border-t hover:bg-gray-50"
    >
      <td className="p-3">{claim.id}</td>

      <td className="p-3 whitespace-nowrap">
        {claim.policy?.customer?.user?.name || "-"}
      </td>

      <td className="p-3 font-semibold">
        {claim.policy?.policyNumber || "-"}
      </td>

      <td className="p-3">
        ₹ {Number(claim.claimAmount || 0).toLocaleString("en-IN")}
      </td>

      <td className="p-3 max-w-xs">
        {claim.reason}
      </td>

      <td className="p-3">
        {claim.createdAt
          ? new Date(claim.createdAt).toLocaleDateString("en-GB")
          : "-"}
      </td>

      <td className="p-3">
        <span
          className={`${badgeColor(
            claim.status
          )} text-white px-3 py-1 rounded-full text-sm`}
        >
          {claim.status}
        </span>
      </td>

      <td className="p-3">

        <div className="flex flex-wrap gap-2">

          <Link
            to={`/claims/view/${claim.id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
          >
            View
          </Link>

          <Link
            to={`/claims/edit/${claim.id}`}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
          >
            Edit
          </Link>

          {claim.status === "PENDING" && (
            <>
              <button
                onClick={() => approveClaim(claim.id)}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
              >
                Approve
              </button>

              <button
                onClick={() => rejectClaim(claim.id)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded"
              >
                Reject
              </button>
            </>
          )}

          <button
            onClick={() => deleteClaim(claim.id)}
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
      colSpan="8"
      className="text-center py-10 text-gray-500"
    >
      No Claims Found
    </td>
  </tr>
)}

          </tbody>

        </table>

      </div>

    </MainLayout>
  );
}

export default Claims;