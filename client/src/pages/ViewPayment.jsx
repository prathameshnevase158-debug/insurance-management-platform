import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function ViewPayment() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [payment, setPayment] = useState(null);

  useEffect(() => {
    loadPayment();
  }, []);

  const loadPayment = async () => {

    try {

      const res = await api.get(`/payments/${id}`);

      setPayment(res.data.payment);

    } catch (err) {

      console.log(err);

    }

  };

  const badge = (status) => {

    if (status === "PAID") return "bg-green-600";

    if (status === "PENDING") return "bg-yellow-500";

    return "bg-red-600";

  };

  if (!payment) {

    return (

      <MainLayout>

        <p className="text-center mt-10">
          Loading...
        </p>

      </MainLayout>

    );

  }

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Payment Details
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded"
        >
          ← Back
        </button>

      </div>

      <div className="bg-white rounded-lg shadow p-8 space-y-5">

        <div>
          <strong>Customer :</strong>{" "}
          {payment.policy?.customer?.user?.name}
        </div>

        <div>
          <strong>Policy Number :</strong>{" "}
          {payment.policy?.policyNumber}
        </div>

        <div>
          <strong>Amount :</strong>{" "}
          ₹ {Number(payment.amount).toLocaleString("en-IN")}
        </div>

        <div>

          <strong>Status :</strong>{" "}

          <span
            className={`${badge(payment.paymentStatus)} text-white px-3 py-1 rounded ml-2`}
          >
            {payment.paymentStatus}
          </span>

        </div>

      </div>

    </MainLayout>

  );

}

export default ViewPayment;