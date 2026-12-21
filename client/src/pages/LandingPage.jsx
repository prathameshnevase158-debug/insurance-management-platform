
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-700 to-purple-800 flex items-center justify-center px-4 py-8">

      {/* Background Effects */}
      <div className="absolute w-80 h-80 bg-blue-500 rounded-full blur-[120px] opacity-20 -top-20 -left-20"></div>
      <div className="absolute w-80 h-80 bg-purple-500 rounded-full blur-[120px] opacity-20 -bottom-20 -right-20"></div>
      <div className="absolute w-64 h-64 bg-cyan-400 rounded-full blur-[100px] opacity-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-sm bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-6">

        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 rounded-full bg-blue-100 border-4 border-blue-200 flex items-center justify-center shadow-lg">
            <span className="text-3xl">🛡️</span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-extrabold text-center text-gray-800">
          Insurance
        </h1>

        <h2 className="text-2xl font-extrabold text-center text-blue-700">
          Management Platform
        </h2>

        <p className="text-center text-gray-500 text-sm mt-3 mb-5">
          Secure Insurance Management System
          <br />
          Choose your login portal
        </p>

        {/* Admin */}
        <Link to="/admin/login" className="block mb-3">
          <div className="group bg-blue-600 hover:bg-blue-700 rounded-2xl p-4 text-white shadow-lg transition-all duration-300 hover:scale-[1.02]">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-blue-100">Administrator</p>
                <h2 className="text-xl font-bold mt-1">Admin Portal</h2>
              </div>
              <div className="text-3xl group-hover:translate-x-2 transition">→</div>
            </div>
          </div>
        </Link>

        {/* Agent */}
        <Link to="/agent/login" className="block mb-3">
          <div className="group bg-purple-600 hover:bg-purple-700 rounded-2xl p-4 text-white shadow-lg transition-all duration-300 hover:scale-[1.02]">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-purple-100">Insurance Employee</p>
                <h2 className="text-xl font-bold mt-1">Agent Portal</h2>
              </div>
              <div className="text-3xl group-hover:translate-x-2 transition">→</div>
            </div>
          </div>
        </Link>

        {/* Customer */}
        <Link to="/customer/login" className="block">
          <div className="group bg-green-600 hover:bg-green-700 rounded-2xl p-4 text-white shadow-lg transition-all duration-300 hover:scale-[1.02]">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-green-100">Customer</p>
                <h2 className="text-xl font-bold mt-1">Customer Portal</h2>
              </div>
              <div className="text-3xl group-hover:translate-x-2 transition">→</div>
            </div>
          </div>
        </Link>

        {/* Footer */}
        <div className="border-t border-gray-200 mt-5 pt-3 text-center">
          <p className="text-gray-500 text-xs">
            Insurance Management Platform
          </p>
          <p className="text-gray-400 text-xs mt-1">Version 1.0</p>
          <p className="text-gray-700 font-semibold text-sm mt-2">
            Developed by Prathamesh Nevase
          </p>
        </div>

      </div>
    </div>
  );
}

export default LandingPage;
