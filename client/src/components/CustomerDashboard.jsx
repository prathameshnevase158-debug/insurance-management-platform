import CustomerLayout from "../../layouts/CustomerLayout";

function CustomerDashboard() {

  const customer = JSON.parse(
    localStorage.getItem("customer")
  );

  return (

    <CustomerLayout>

      <h1 className="text-3xl font-bold mb-8">
        Welcome, {customer?.name}
      </h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-blue-600 text-white rounded-xl p-6">
          <h2 className="text-lg">My Policies</h2>
          <p className="text-4xl font-bold mt-2">0</p>
        </div>

        <div className="bg-green-600 text-white rounded-xl p-6">
          <h2 className="text-lg">Active Policies</h2>
          <p className="text-4xl font-bold mt-2">0</p>
        </div>

        <div className="bg-yellow-500 text-white rounded-xl p-6">
          <h2 className="text-lg">My Claims</h2>
          <p className="text-4xl font-bold mt-2">0</p>
        </div>

        <div className="bg-red-600 text-white rounded-xl p-6">
          <h2 className="text-lg">Premium Due</h2>
          <p className="text-4xl font-bold mt-2">₹0</p>
        </div>

      </div>

    </CustomerLayout>

  );

}

export default CustomerDashboard;