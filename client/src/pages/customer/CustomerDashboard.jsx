import { useEffect, useState } from "react";
import CustomerLayout from "../../layouts/CustomerLayout";
import api from "../../services/api";

function CustomerDashboard() {

  const customer = JSON.parse(localStorage.getItem("customer"));

  const [dashboard, setDashboard] = useState({
    totalPolicies: 0,
    totalClaims: 0,
    totalPayments: 0,
    totalDocuments: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {

    try {

      const res = await api.get("/customer/dashboard");

      setDashboard(res.data.dashboard);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <CustomerLayout>

      <h1 className="text-3xl font-bold mb-8">
        Welcome, {customer?.name}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-blue-600 text-white rounded-xl p-6 shadow-lg">

          <h2 className="text-lg font-semibold">
            My Policies
          </h2>

          <p className="text-4xl font-bold mt-4">
            {dashboard.totalPolicies}
          </p>

        </div>

        <div className="bg-green-600 text-white rounded-xl p-6 shadow-lg">

          <h2 className="text-lg font-semibold">
            My Claims
          </h2>

          <p className="text-4xl font-bold mt-4">
            {dashboard.totalClaims}
          </p>

        </div>

        <div className="bg-yellow-500 text-white rounded-xl p-6 shadow-lg">

          <h2 className="text-lg font-semibold">
            My Payments
          </h2>

          <p className="text-4xl font-bold mt-4">
            {dashboard.totalPayments}
          </p>

        </div>

        <div className="bg-purple-600 text-white rounded-xl p-6 shadow-lg">

          <h2 className="text-lg font-semibold">
            My Documents
          </h2>

          <p className="text-4xl font-bold mt-4">
            {dashboard.totalDocuments}
          </p>

        </div>

      </div>

      <div className="bg-white rounded-xl shadow-lg mt-8 p-6">

        <h2 className="text-2xl font-bold mb-4">
          Customer Information
        </h2>

        <div className="space-y-3">

          <p>
            <strong>Name:</strong> {customer?.name}
          </p>

          <p>
            <strong>Email:</strong> {customer?.email}
          </p>

          <p>
            <strong>Role:</strong> {customer?.role}
          </p>

        </div>

      </div>

    </CustomerLayout>

  );

}

export default CustomerDashboard;