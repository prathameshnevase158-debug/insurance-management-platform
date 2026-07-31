import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function ClaimForm() {

  const navigate = useNavigate();

  const [policies, setPolicies] = useState([]);

  const [formData, setFormData] = useState({
    policyId: "",
    claimAmount: "",
    reason: "",
  });

  useEffect(() => {
    loadPolicies();
  }, []);

  const loadPolicies = async () => {

    try {

      const res = await api.get("/policies");

      setPolicies(res.data.policies || []);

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

  const saveClaim = async (e) => {

    e.preventDefault();

    try {

      await api.post("/claims", formData);

      alert("Claim Created Successfully");

      navigate("/claims");

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Claim Creation Failed"
      );

    }

  };

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

  <h1 className="text-3xl font-bold">
    Add Claim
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
  onSubmit={saveClaim}
  className="bg-white p-8 rounded-lg shadow-lg space-y-5 max-w-2xl"
>

  <div>
    <label className="block mb-2 font-semibold">
      Policy
    </label>

    <select
      name="policyId"
      value={formData.policyId}
      onChange={handleChange}
      className="border p-3 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none"
      required
    >
      <option value="">
        Select Policy
      </option>

      {policies.map((policy) => (
        <option
          key={policy.id}
          value={policy.id}
        >
          {policy.policyNumber} - {policy.customer?.user?.name}
        </option>
      ))}

    </select>
  </div>

  <div>
    <label className="block mb-2 font-semibold">
      Claim Amount (₹)
    </label>

    <input
      type="number"
      name="claimAmount"
      placeholder="Enter Claim Amount"
      value={formData.claimAmount}
      onChange={handleChange}
      className="border p-3 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none"
      required
    />
  </div>

  <div>
    <label className="block mb-2 font-semibold">
      Claim Reason
    </label>

    <textarea
      name="reason"
      rows="5"
      placeholder="Enter Claim Reason"
      value={formData.reason}
      onChange={handleChange}
      className="border p-3 rounded w-full resize-none focus:ring-2 focus:ring-blue-500 outline-none"
      required
    />
  </div>

  <div className="flex gap-3">

    <button
      type="submit"
      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded"
    >
      Save Claim
    </button>

    <button
      type="button"
      onClick={() => navigate(-1)}
      className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded"
    >
      Cancel
    </button>

  </div>

</form>

    </MainLayout>

  );

}

export default ClaimForm;