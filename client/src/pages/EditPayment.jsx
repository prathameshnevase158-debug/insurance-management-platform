import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function EditPayment() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    amount: "",
    paymentStatus: "PENDING",
  });

  useEffect(() => {
    loadPayment();
  }, []);

  const loadPayment = async () => {

    try {

      const res = await api.get(`/payments/${id}`);

      const payment = res.data.payment;

      setFormData({
        amount: payment.amount,
        paymentStatus: payment.paymentStatus,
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

  const updatePayment = async (e) => {

    e.preventDefault();

    try {

      await api.put(`/payments/${id}`, formData);

      alert("Payment Updated Successfully");

      navigate("/payments");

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
          Edit Payment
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
        onSubmit={updatePayment}
        className="bg-white p-8 rounded-lg shadow space-y-5"
      >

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
            Update Payment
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

export default EditPayment;