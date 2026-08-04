import { useEffect, useState } from "react";
import CustomerLayout from "../../layouts/CustomerLayout";
import customerApi from "../../services/customerApi";

function MyProfile() {

  const [customer, setCustomer] = useState(null);

  const [formData, setFormData] = useState({
    phone: "",
    address: "",
    dob: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {

    try {

      const res = await customerApi.get("/customer/profile");

      setCustomer(res.data.customer);

      setFormData({

        phone: res.data.customer.phone || "",

        address: res.data.customer.address || "",

        dob: res.data.customer.dob
          ? res.data.customer.dob.substring(0, 10)
          : "",

      });

    } catch (error) {

      console.log(error);

      alert("Failed to Load Profile");

    } finally {

      setLoading(false);

    }

  };

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const updateProfile = async () => {

    try {

      await customerApi.put(
        "/customer/profile",
        formData
      );

      alert("Profile Updated Successfully");

      loadProfile();

    } catch (error) {

      console.log(error);

      alert("Failed to Update Profile");

    }

  };

  if (loading) {

    return (

      <CustomerLayout>

        <h1 className="text-2xl font-bold">

          Loading...

        </h1>

      </CustomerLayout>

    );

  }

  return (

    <CustomerLayout>

      <h1 className="text-3xl font-bold mb-8">

        My Profile

      </h1>

      <div className="bg-white rounded-lg shadow-lg p-8">

        <div className="grid grid-cols-2 gap-6">

          <div>

            <label className="font-semibold">

              Name

            </label>

            <input
              value={customer?.user?.name || ""}
              readOnly
              className="border rounded p-3 mt-1 w-full bg-gray-100"
            />

          </div>

          <div>

            <label className="font-semibold">

              Email

            </label>

            <input
              value={customer?.user?.email || ""}
              readOnly
              className="border rounded p-3 mt-1 w-full bg-gray-100"
            />

          </div>

          <div>

            <label className="font-semibold">

              Phone

            </label>

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="border rounded p-3 mt-1 w-full"
            />

          </div>

          <div>

            <label className="font-semibold">

              Date of Birth

            </label>

            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="border rounded p-3 mt-1 w-full"
            />

          </div>

          <div className="col-span-2">

            <label className="font-semibold">

              Address

            </label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="4"
              className="border rounded p-3 mt-1 w-full"
            />

          </div>

        </div>

        <button
          onClick={updateProfile}
          className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
        >

          Update Profile

        </button>

      </div>

    </CustomerLayout>

  );

}

export default MyProfile;