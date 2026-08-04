import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBell } from "react-icons/fa";

import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function Navbar() {

  const { user, setUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const [notifications, setNotifications] = useState({
    count: 0,
    policies: [],
  });

  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {

      const res = await api.get("/policies/notifications");

      console.log(res.data);

      console.log("Notifications =>", [
        ...res.data.expiredPolicies,
        ...res.data.expiringSoon,
      ]);

      setNotifications({
        count: res.data.expiredCount + res.data.expiringSoonCount,

        policies: [
          ...res.data.expiredPolicies,
          ...res.data.expiringSoon,
        ],
      });

    } catch (err) {
      console.log(err);
    }
  };

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);

    navigate("/");

  };

  return (

    <div className="bg-white shadow flex justify-between items-center px-6 py-4">

      <h2 className="text-2xl font-bold">
        Insurance Management
      </h2>

      <div className="flex items-center gap-5">

        {/* Notification Bell */}

        <div className="relative">

          <button
            onClick={() =>
              setShowNotification(!showNotification)
            }
            className="relative text-2xl"
          >

            <FaBell />

            {notifications.count > 0 && (

              <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">

                {notifications.count}

              </span>

            )}

          </button>

          {showNotification && (

            <div className="absolute right-0 mt-3 w-80 bg-white border rounded-lg shadow-xl z-50">

              <div className="p-3 border-b font-bold">
                Policy Notifications
              </div>

              {notifications.count === 0 ? (

                <div className="p-4 text-gray-500">
                  No Notifications
                </div>

              ) : (

                notifications.policies.map((policy) => (

                  <div
                    key={policy.id}
                    className="p-3 border-b hover:bg-gray-100"
                  >

                    <p className="font-semibold">
                      {policy.policyNumber || "N/A"}
                    </p>

                    <p>
                      {policy.customer?.user?.name || "Unknown Customer"}
                    </p>

                    <p className="text-sm text-red-600">
                      Expiry :{" "}
                      {policy.endDate
                        ? new Date(policy.endDate).toLocaleDateString("en-GB")
                        : "N/A"}
                    </p>

                  </div>

                ))

              )}

            </div>

          )}

        </div>

        <span className="font-semibold">
          {user?.name}
        </span>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>

    </div>

  );

}

export default Navbar;