import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function AgentClaims() {
  const [claims, setClaims] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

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
    } catch (error) {
      console.error("Claims loading failed:", error);
      alert("Failed to load assigned claims");
    } finally {
      setLoading(false);
    }
  };

  const handleDecision = async (id, action) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${action} this claim?`
    );

    if (!confirmed) return;

    try {
      await api.put(`/claims/${id}/${action}`);
      alert(`Claim ${action}d successfully`);
      fetchClaims();
    } catch (error) {
      alert(
        error.response?.data?.message ||
        `Unable to ${action} claim`
      );
    }
  };

  const badgeColor = (status) => {
    if (status === "APPROVED") return "bg-green-600";
    if (status === "REJECTED") return "bg-red-600";
    return "bg-yellow-500";
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white border-b shadow-sm px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-blue-700">
              Insurance Management
            </h1>
            <p className="text-sm text-gray-500">
              Agent Portal - Claims
            </p>
          </div>

          <Link
            to="/agent/dashboard"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold mb-6">
          My Assigned Claims
        </h2>

        <div className="bg-white rounded-lg shadow p-5 mb-6">
          <p className="text-gray-500">Total Assigned Claims</p>
          <p className="text-3xl font-bold">{claims.length}</p>
        </div>

        <div className="flex flex-wrap gap-4 mb-5">
          <input
            type="text"
            placeholder="Search policy number..."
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
          {loading ? (
            <p className="text-center py-10">Loading claims...</p>
          ) : (
            <table className="min-w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Policy</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Reason</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {claims.length > 0 ? (
                  claims.map((claim) => (
                    <tr key={claim.id} className="border-t">
                      <td className="p-3">{claim.id}</td>
                      <td className="p-3">
                        {claim.policy?.customer?.user?.name || "-"}
                      </td>
                      <td className="p-3">
                        {claim.policy?.policyNumber || "-"}
                      </td>
                      <td className="p-3">
                        ₹ {Number(claim.claimAmount || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="p-3">{claim.reason}</td>
                      <td className="p-3">
                        <span className={`${badgeColor(claim.status)} text-white px-3 py-1 rounded-full text-sm`}>
                          {claim.status}
                        </span>
                      </td>
                      <td className="p-3">
                        {claim.status === "PENDING" ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleDecision(claim.id, "approve")}
                              className="bg-green-600 text-white px-3 py-1 rounded"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleDecision(claim.id, "reject")}
                              className="bg-red-600 text-white px-3 py-1 rounded"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-500">No action</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-10 text-gray-500">
                      No assigned claims found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
