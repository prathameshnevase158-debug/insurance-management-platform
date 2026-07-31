import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function PaymentForm() {

  const navigate = useNavigate();

  const [policies, setPolicies] = useState([]);

  const [formData, setFormData] = useState({
    policyId: "",
    amount: "",
    paymentStatus: "PENDING",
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

  const savePayment = async (e) => {

    e.preventDefault();

    try {

      await api.post("/payments", formData);

      alert("Payment Created Successfully");

      navigate("/payments");

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Payment Creation Failed"
      );

    }

  };

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Add Payment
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
        onSubmit={savePayment}
        className="bg-white p-8 rounded-lg shadow space-y-5"
      >

        <select
          name="policyId"
          value={formData.policyId}
          onChange={handleChange}
          className="border w-full p-3 rounded"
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

        <input
          type="number"
          name="amount"
          placeholder="Payment Amount"
          value={formData.amount}
          onChange={handleChange}
          className="border w-full p-3 rounded"
          required
        />

        <select
          name="paymentStatus"
          value={formData.paymentStatus}
          onChange={handleChange}
          className="border w-full p-3 rounded"
        >
          <option value="PENDING">PENDING</option>
          <option value="PAID">PAID</option>
          <option value="FAILED">FAILED</option>
        </select>

        <div className="flex gap-4 pt-2">

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
          >
            Save Payment
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg"
          >
            Cancel
          </button>

        </div>

      </form>

    </MainLayout>

  );

}

export default PaymentForm;