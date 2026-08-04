import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import Customers from "./pages/Customers";
import CustomerForm from "./pages/CustomerForm";
import EditCustomer from "./pages/EditCustomer";

import Policies from "./pages/Policies";
import PolicyForm from "./pages/PolicyForm";
import EditPolicy from "./pages/EditPolicy";

import Claims from "./pages/Claims";
import ClaimForm from "./pages/ClaimForm";
import EditClaim from "./pages/EditClaim";
import ViewClaim from "./pages/ViewClaim";

import Payments from "./pages/Payments";
import PaymentForm from "./pages/PaymentForm";
import EditPayment from "./pages/EditPayment";
import ViewPayment from "./pages/ViewPayment";

import Documents from "./pages/Documents";
import DocumentForm from "./pages/DocumentForm";
import ViewDocument from "./pages/ViewDocument";
import EditDocument from "./pages/EditDocument";

import Reports from "./pages/Reports";
import CustomerHistory from "./pages/CustomerHistory";
import AddEmployee from "./pages/AddEmployee";

import Employees from "./pages/Employees";
import Departments from "./pages/Departments";

import CustomerLogin from "./pages/customer/CustomerLogin";
import CustomerDashboard from "./pages/customer/CustomerDashboard";

import MyClaims from "./pages/customer/MyClaims";

import MyPolicies from "./pages/customer/MyPolicies";

import RaiseClaim from "./pages/customer/RaiseClaim";

import MyPayments from "./pages/customer/MyPayments";

import MyDocuments from "./pages/customer/MyDocuments";

import MyProfile from "./pages/customer/MyProfile";

import ChangePassword from "./pages/customer/ChangePassword";

function App() {

  return (

    <Routes>

      {/* Login */}

      <Route
        path="/"
        element={<Login />}
      />

      {/* Dashboard */}

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      {/* Customers */}

      <Route
        path="/customers"
        element={<Customers />}
      />

      <Route
        path="/customers/add"
        element={<CustomerForm />}
      />

      <Route
        path="/customers/edit/:id"
        element={<EditCustomer />}
      />
      <Route
        path="/customers/history/:id"
        element={<CustomerHistory />}
      />

      {/* Policies */}

      <Route
        path="/policies"
        element={<Policies />}
      />

      <Route
        path="/policies/add"
        element={<PolicyForm />}
      />

      <Route
        path="/policies/edit/:id"
        element={<EditPolicy />}
      />

      {/* Claims */}

      <Route
        path="/claims"
        element={<Claims />}
      />

      <Route
        path="/claims/add"
        element={<ClaimForm />}
      />

      <Route
        path="/claims/edit/:id"
        element={<EditClaim />}
      />

      <Route
        path="/claims/view/:id"
        element={<ViewClaim />}
      />

      {/* Payments */}

      <Route
        path="/payments"
        element={<Payments />}
      />

      <Route
        path="/payments/add"
        element={<PaymentForm />}
      />

      <Route
        path="/payments/edit/:id"
        element={<EditPayment />}
      />

      <Route
        path="/payments/view/:id"
        element={<ViewPayment />}
      />

      {/* Documents */}

      <Route
        path="/documents"
        element={<Documents />}
      />

      <Route
        path="/documents/add"
        element={<DocumentForm />}
      />

      <Route
        path="/documents/view/:id"
        element={<ViewDocument />}
      />

      <Route
        path="/documents/edit/:id"
        element={<EditDocument />}
      />

      {/* Reports */}

      <Route
        path="/reports"
        element={<Reports />}
      />

      <Route path="/employees" element={<Employees />} />

      <Route path="/employees/add" element={<AddEmployee />} />

      <Route path="/departments" element={<Departments />} />

      <Route
        path="/customer/login"
        element={<CustomerLogin />}
      />

      <Route
        path="/customer/dashboard"
        element={<CustomerDashboard />}
      />

   <Route
  path="/customer/policies"
  element={<MyPolicies />}
/>

<Route
  path="/customer/claims"
  element={<MyClaims />}
/>

<Route
  path="/customer/claims/add"
  element={<RaiseClaim />}
/>

<Route
  path="/customer/payments"
  element={<MyPayments />}
/>

<Route
  path="/customer/documents"
  element={<MyDocuments />}
/>

<Route
  path="/customer/profile"
  element={<MyProfile />}
/>

<Route
  path="/customer/change-password"
  element={<ChangePassword />}
/>

    </Routes>



  );

}

export default App;