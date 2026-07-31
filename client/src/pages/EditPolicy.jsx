import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function EditPolicy() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    policyType: "",
    premiumAmount: "",
    startDate: "",
    endDate: "",
    status: "ACTIVE",
  });

  useEffect(() => {
    loadPolicy();
  }, []);

  const loadPolicy = async () => {

    try {

      const res = await api.get(`/policies/${id}`);

      const policy = res.data.policy;

      setFormData({
        policyType: policy.policyType,
        premiumAmount: policy.premiumAmount,
        startDate: policy.startDate.substring(0,10),
        endDate: policy.endDate.substring(0,10),
        status: policy.status,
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

  const updatePolicy = async (e) => {

    e.preventDefault();

    try {

      await api.put(`/policies/${id}`, formData);

      alert("Policy Updated Successfully");

      navigate("/policies");

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Update Failed"
      );

    }

  };

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

  <h1 className="text-3xl font-bold">
    Edit Policy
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
        onSubmit={updatePolicy}
        className="bg-white p-8 rounded shadow space-y-4"
      >

        <input
          type="text"
          name="policyType"
          placeholder="Policy Type"
          className="border p-3 rounded w-full"
          value={formData.policyType}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="premiumAmount"
          placeholder="Premium Amount"
          className="border p-3 rounded w-full"
          value={formData.premiumAmount}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="startDate"
          className="border p-3 rounded w-full"
          value={formData.startDate}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="endDate"
          className="border p-3 rounded w-full"
          value={formData.endDate}
          onChange={handleChange}
          required
        />

        <select
          name="status"
          className="border p-3 rounded w-full"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="ACTIVE">ACTIVE</option>
          <option value="EXPIRED">EXPIRED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>

        <button
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Update Policy
        </button>

      </form>

    </MainLayout>

  );

}

export default EditPolicy;