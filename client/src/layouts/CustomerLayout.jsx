import CustomerSidebar from "../components/CustomerSidebar";

function CustomerLayout({ children }) {
  return (
    <div className="flex">
      <CustomerSidebar />

      <div className="flex-1 bg-slate-100 min-h-screen p-6">
        {children}
      </div>
    </div>
  );
}

export default CustomerLayout;