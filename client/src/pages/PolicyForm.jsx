import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function PolicyForm() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);

  const [formData, setFormData] = useState({
    customerId: "",
    policyType: "",
    premiumAmount: "",
    startDate: "",
    endDate: "",
  });

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const res = await api.get("/customers");
      setCustomers(res.data.customers || []);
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

  const savePolicy = async (e) => {
    e.preventDefault();

    try {
      await api.post("/policies", formData);

      alert("Policy Created Successfully");

      navigate("/policies");

    } catch (err) {
  console.log(err.response?.data);
  alert(JSON.stringify(err.response?.data, null, 2));
}
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Add Policy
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
        onSubmit={savePolicy}
        className="bg-white p-8 rounded shadow space-y-4"
      >

        <select
          name="customerId"
          value={formData.customerId}
          onChange={handleChange}
          className="border p-3 rounded w-full"
          required
        >
          <option value="">
            Select Customer
          </option>

          {customers.map((c) => (
            <option
              key={c.customer.id}
              value={c.customer.id}
            >
              {c.name}
            </option>
          ))}

        </select>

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

        <button
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Save Policy
        </button>

      </form>

    </MainLayout>
  );
}

export default PolicyForm;