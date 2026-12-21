
import { Routes, Route } from "react-router-dom";

// Landing
import LandingPage from "./pages/LandingPage";

// Admin
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import CustomerForm from "./pages/CustomerForm";
import EditCustomer from "./pages/EditCustomer";
import CustomerHistory from "./pages/CustomerHistory";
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
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import Departments from "./pages/Departments";
import AgentClaims from "./pages/AgentClaims";

// Agent
import AgentLogin from "./pages/AgentLogin";
import AgentDashboard from "./pages/AgentDashboard";

// Customer
import CustomerLogin from "./pages/customer/CustomerLogin";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import MyPolicies from "./pages/customer/MyPolicies";
import MyClaims from "./pages/customer/MyClaims";
import RaiseClaim from "./pages/customer/RaiseClaim";
import MyPayments from "./pages/customer/MyPayments";
import MyDocuments from "./pages/customer/MyDocuments";
import MyProfile from "./pages/customer/MyProfile";
import ChangePassword from "./pages/customer/ChangePassword";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      {/* Admin */}
      <Route path="/admin/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/customers" element={<Customers />} />
      <Route path="/customers/add" element={<CustomerForm />} />
      <Route path="/customers/edit/:id" element={<EditCustomer />} />
      <Route path="/customers/history/:id" element={<CustomerHistory />} />

      <Route path="/policies" element={<Policies />} />
      <Route path="/policies/add" element={<PolicyForm />} />
      <Route path="/policies/edit/:id" element={<EditPolicy />} />

      <Route path="/claims" element={<Claims />} />
      <Route path="/claims/add" element={<ClaimForm />} />
      <Route path="/claims/edit/:id" element={<EditClaim />} />
      <Route path="/claims/view/:id" element={<ViewClaim />} />

      <Route path="/payments" element={<Payments />} />
      <Route path="/payments/add" element={<PaymentForm />} />
      <Route path="/payments/edit/:id" element={<EditPayment />} />
      <Route path="/payments/view/:id" element={<ViewPayment />} />

      <Route path="/documents" element={<Documents />} />
      <Route path="/documents/add" element={<DocumentForm />} />
      <Route path="/documents/view/:id" element={<ViewDocument />} />
      <Route path="/documents/edit/:id" element={<EditDocument />} />

      <Route path="/reports" element={<Reports />} />

      <Route path="/employees" element={<Employees />} />
      <Route path="/employees/add" element={<AddEmployee />} />
      <Route path="/departments" element={<Departments />} />

      {/* Agent */}
      <Route path="/agent/login" element={<AgentLogin />} />
      <Route path="/agent/dashboard" element={<AgentDashboard />} />
      <Route path="/agent/claims" element={<AgentClaims />} />

      {/* Customer */}
      <Route path="/customer/login" element={<CustomerLogin />} />
      <Route path="/customer/dashboard" element={<CustomerDashboard />} />
      <Route path="/customer/policies" element={<MyPolicies />} />
      <Route path="/customer/claims" element={<MyClaims />} />
      <Route path="/customer/claims/add" element={<RaiseClaim />} />
      <Route path="/customer/payments" element={<MyPayments />} />
      <Route path="/customer/documents" element={<MyDocuments />} />
      <Route path="/customer/profile" element={<MyProfile />} />
      <Route
        path="/customer/change-password"
        element={<ChangePassword />}
      />
    </Routes>
  );
}

export default App;
