import { useState } from "react";
import CustomerLayout from "../../layouts/CustomerLayout";
import customerApi from "../../services/customerApi";

function ChangePassword() {

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const changePassword = async () => {

    if (formData.newPassword !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      const res = await customerApi.put(
        "/customer/profile/change-password",
        {
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
        }
      );

      alert(res.data.message);

      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to Change Password"
      );

    }

  };

  return (
    <CustomerLayout>

      <h1 className="text-3xl font-bold mb-6">
        Change Password
      </h1>

      <div className="bg-white p-8 rounded shadow max-w-xl">

        <input
          type="password"
          name="currentPassword"
          placeholder="Current Password"
          value={formData.currentPassword}
          onChange={handleChange}
          className="border w-full p-3 rounded mb-4"
        />

        <input
          type="password"
          name="newPassword"
          placeholder="New Password"
          value={formData.newPassword}
          onChange={handleChange}
          className="border w-full p-3 rounded mb-4"
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className="border w-full p-3 rounded mb-4"
        />

        <button
          onClick={changePassword}
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Change Password
        </button>

      </div>

    </CustomerLayout>
  );

}

export default ChangePassword;