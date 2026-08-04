import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

import {
  LineChart,
  Line,
 XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {

  const [loading, setLoading] = useState(true);

  const [growthData, setGrowthData] = useState([]);

  const [report, setReport] = useState({
    customers: 0,
    policies: 0,
    claims: 0,
    premium: 0,
  });

  const [counts, setCounts] = useState({
    customers: 0,
    policies: 0,
    claims: 0,
    payments: 0,
    documents: 0,
  });

  const [notifications, setNotifications] = useState({
    expiredCount: 0,
    expiringSoonCount: 0,
    expiredPolicies: [],
    expiringSoon: [],
  });

  const [recentCustomers, setRecentCustomers] = useState([]);
  const [recentPolicies, setRecentPolicies] = useState([]);
  const [recentClaims, setRecentClaims] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);

  useEffect(() => {
    fetchDashboard();
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {

      const res = await api.get("/policies/expiring");

      setNotifications(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  const fetchDashboard = async () => {

    try {

      setLoading(true);

      const [
        customerRes,
        policyRes,
        claimRes,
        paymentRes,
        documentRes,
        growthRes,
        reportRes,
      ] = await Promise.all([
        api.get("/customers"),
        api.get("/policies"),
        api.get("/claims"),
        api.get("/payments"),
        api.get("/documents"),
        api.get("/customers/growth"),
        api.get("/reports"),
      ]);

      console.log(reportRes.data);
      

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

      setRecentCustomers(
        customerRes.data.customers?.slice(0, 5) || []
      );

      setRecentPolicies(
        policyRes.data.policies?.slice(0, 5) || []
      );

      setRecentClaims(
        claimRes.data.claims?.slice(0, 5) || []
      );

      setRecentPayments(
        paymentRes.data.payments?.slice(0, 5) || []
      );

      setGrowthData(
        growthRes.data.growth || []
      );

      console.log(reportRes.data.reports);
console.log(reportRes.data.reports.monthlyBusiness);

      setReport({

        customers:
          reportRes.data.reports.monthlyBusiness.customers,

        policies:
          reportRes.data.reports.monthlyBusiness.policies,

        claims:
          reportRes.data.reports.monthlyBusiness.claims,

        premium:
          reportRes.data.reports.monthlyBusiness.premium,

      });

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

  const cards = [     {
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
          onClick={() => {
            fetchDashboard();
            loadNotifications();
          }}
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

            <h3 className="text-lg">
              {card.title}
            </h3>

            <p className="text-4xl font-bold mt-2">
              {card.value}
            </p>

          </div>

        ))}

      </div>

      {/* Recent Tables */}

      <div className="grid lg:grid-cols-2 gap-6">

        <Table
          title="Recent Customers"
          headers={["Name", "Phone"]}
          data={recentCustomers}
          render={(item) => (
            <>
              <td className="py-2">{item.name}</td>
              <td>{item.customer?.phone}</td>
            </>
          )}
        />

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

        <Table
          title="Recent Payments"
          headers={["Amount", "Status"]}
          data={recentPayments}
          render={(item) => (
            <>
              <td className="py-2">
                ₹ {item.amount}
              </td>

              <td>{item.paymentStatus}</td>
            </>
          )}
        />

      </div>

      {/* Customer Growth Chart */}

      <div className="bg-white rounded-xl shadow-lg p-6 mt-8">

        <h2 className="text-2xl font-bold mb-5">
          Customer Growth
        </h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >

          <LineChart data={growthData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="customers"
              stroke="#2563eb"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

            {/* Monthly Business Report */}

      <div className="bg-white rounded-xl shadow-lg p-6 mt-8">

        <h2 className="text-2xl font-bold mb-5">
          Monthly Business Report
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          <div className="bg-blue-100 rounded-lg p-5">

            <p className="text-gray-600">
              New Customers
            </p>

            <h3 className="text-3xl font-bold">
              {report.customers}
            </h3>

          </div>

          <div className="bg-green-100 rounded-lg p-5">

            <p className="text-gray-600">
              New Policies
            </p>

            <h3 className="text-3xl font-bold">
              {report.policies}
            </h3>

          </div>

          <div className="bg-yellow-100 rounded-lg p-5">

            <p className="text-gray-600">
              Claims
            </p>

            <h3 className="text-3xl font-bold">
              {report.claims}
            </h3>

          </div>

          <div className="bg-red-100 rounded-lg p-5">

            <p className="text-gray-600">
              Premium
            </p>

            <h3 className="text-3xl font-bold">
              ₹ {report.premium}
            </h3>

          </div>

        </div>

      </div>

    </MainLayout>

  );

}

function Table({
  title,
  headers,
  data,
  render,
}) {

  return (

    <div className="bg-white rounded-xl shadow-lg p-5">

      <h2 className="text-xl font-bold mb-4">
        {title}
      </h2>

      {data.length === 0 ? (

        <div className="text-center py-6 text-gray-500">
          No Data Found
        </div>

      ) : (

        <table className="w-full">

          <thead>

            <tr className="border-b">

              {headers.map((header) => (

                <th
                  key={header}
                  className="text-left py-2"
                >
                  {header}
                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {data.map((item) => (

              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >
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