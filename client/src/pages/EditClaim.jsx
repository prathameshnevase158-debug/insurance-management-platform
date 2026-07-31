import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function EditClaim() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    claimAmount: "",
    reason: "",
    status: "PENDING",
  });

  useEffect(() => {
    loadClaim();
  }, []);

  const loadClaim = async () => {

    try {

      const res = await api.get(`/claims/${id}`);

      const claim = res.data.claim;

      setFormData({
        claimAmount: claim.claimAmount,
        reason: claim.reason,
        status: claim.status,
      });

    } catch (err) {

      console.log(err);

    }

  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const updateClaim = async (e) => {

    e.preventDefault();

    try {

      await api.put(`/claims/${id}`, formData);

      alert("Claim Updated Successfully");

      navigate("/claims");

    } catch (err) {

      console.log(err);

      alert(err.response?.data?.message || "Update Failed");

    }

  };

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

  <h1 className="text-3xl font-bold">
    Edit Claim
  </h1>

  <button
    type="button"
    onClick={() => navigate(-1)}
    className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded"
  >
    ← Back
  </button>

</div>

      <form
        onSubmit={updateClaim}
        className="bg-white p-8 rounded shadow space-y-4"
      >

        <input
          type="number"
          name="claimAmount"
          value={formData.claimAmount}
          onChange={handleChange}
          className="border p-3 rounded w-full"
          required
        />

        <textarea
          name="reason"
          rows="4"
          value={formData.reason}
          onChange={handleChange}
          className="border p-3 rounded w-full"
          required
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-3 rounded w-full"
        >
          <option value="PENDING">PENDING</option>
          <option value="APPROVED">APPROVED</option>
          <option value="REJECTED">REJECTED</option>
        </select>

        <button className="bg-blue-600 text-white px-6 py-3 rounded">
          Update Claim
        </button>

      </form>

    </MainLayout>

  );

}

export default EditClaim;