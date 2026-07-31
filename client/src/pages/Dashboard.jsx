import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function Dashboard() {
  const [loading, setLoading] = useState(true);

  const [counts, setCounts] = useState({
    customers: 0,
    policies: 0,
    claims: 0,
    payments: 0,
    documents: 0,
  });

  const [recentCustomers, setRecentCustomers] = useState([]);
  const [recentPolicies, setRecentPolicies] = useState([]);
  const [recentClaims, setRecentClaims] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const [
        customerRes,
        policyRes,
        claimRes,
        paymentRes,
        documentRes,
      ] = await Promise.all([
        api.get("/customers"),
        api.get("/policies"),
        api.get("/claims"),
        api.get("/payments"),
        api.get("/documents"),
      ]);

      setCounts({
        customers:
          customerRes.data.totalRecords ??
          customerRes.data.count ??
          customerRes.data.customers?.length ??
          0,

        policies:
          policyRes.data.totalRecords ??
          policyRes.data.count ??
          policyRes.data.policies?.length ??
          0,

        claims:
          claimRes.data.totalRecords ??
          claimRes.data.count ??
          claimRes.data.claims?.length ??
          0,

        payments:
          paymentRes.data.totalRecords ??
          paymentRes.data.count ??
          paymentRes.data.payments?.length ??
          0,

        documents:
          documentRes.data.totalRecords ??
          documentRes.data.count ??
          documentRes.data.documents?.length ??
          0,
      });

      setRecentCustomers(customerRes.data.customers?.slice(0, 5) || []);
      setRecentPolicies(policyRes.data.policies?.slice(0, 5) || []);
      setRecentClaims(claimRes.data.claims?.slice(0, 5) || []);
      setRecentPayments(paymentRes.data.payments?.slice(0, 5) || []);
    } catch (err) {
      console.log(err);
      alert("Failed to load Dashboard");
    } finally {
      setLoading(false);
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

  const cards = [
    {
      title: "Customers",
      value: counts.customers,
      color: "bg-blue-600",
    },
    {
      title: "Policies",
      value: counts.policies,
      color: "bg-green-600",
    },
    {
      title: "Claims",
      value: counts.claims,
      color: "bg-purple-600",
    },
    {
      title: "Payments",
      value: counts.payments,
      color: "bg-red-600",
    },
    {
      title: "Documents",
      value: counts.documents,
      color: "bg-orange-600",
    },
  ];

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <button
          onClick={fetchDashboard}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          Refresh
        </button>

      </div>

      {/* Dashboard Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5 mb-8">

        {cards.map((card) => (

          <div
            key={card.title}
            className={`${card.color} text-white rounded-xl shadow-lg p-6 hover:scale-105 transition`}
          >
            <h3 className="text-lg">{card.title}</h3>

            <p className="text-4xl font-bold mt-2">
              {card.value}
            </p>

          </div>

        ))}

      </div>

      {/* Tables */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Customers */}

        <Table
          title="Recent Customers"
          headers={["Name", "Phone"]}
          data={recentCustomers}
          render={(item) => (
            <>
              <td className="py-2">{item.name}</td>
              <td>{item.phone}</td>
            </>
          )}
        />

        {/* Policies */}

        <Table
          title="Recent Policies"
          headers={["Policy", "Status"]}
          data={recentPolicies}
          render={(item) => (
            <>
              <td className="py-2">{item.policyNumber}</td>
              <td>{item.status}</td>
            </>
          )}
        />

        {/* Claims */}

        <Table
          title="Recent Claims"
          headers={["ID", "Status"]}
          data={recentClaims}
          render={(item) => (
            <>
              <td className="py-2">{item.id}</td>
              <td>{item.claimStatus}</td>
            </>
          )}
        />

        {/* Payments */}

        <Table
          title="Recent Payments"
          headers={["Amount", "Status"]}
          data={recentPayments}
          render={(item) => (
            <>
              <td className="py-2">₹ {item.amount}</td>
              <td>{item.paymentStatus}</td>
            </>
          )}
        />

      </div>

    </MainLayout>
  );
}

function Table({ title, headers, data, render }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5">

      <h2 className="text-xl font-bold mb-4">
        {title}
      </h2>

      {data.length === 0 ? (
        <div className="text-center text-gray-500 py-6">
          No Data Found
        </div>
      ) : (
        <table className="w-full">

          <thead>

            <tr className="border-b">

              {headers.map((h) => (
                <th key={h} className="text-left py-2">
                  {h}
                </th>
              ))}

            </tr>

          </thead>

          <tbody>

            {data.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                {render(item)}
              </tr>
            ))}

          </tbody>

        </table>
      )}

    </div>
  );
}

export default Dashboard;