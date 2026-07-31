import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function EditCustomer() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    dob: "",
  });

  useEffect(() => {
    loadCustomer();
  }, []);

  const loadCustomer = async () => {

    try {

      const res = await api.get(`/customers/${id}`);

      const customer = res.data.customer;

      setFormData({
        name: customer.name,
        phone: customer.customer.phone,
        address: customer.customer.address,
        dob: customer.customer.dob
          ? customer.customer.dob.substring(0, 10)
          : "",
      });

    } catch (err) {

      console.log(err);

    }

  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.put(`/customers/${id}`, formData);

      alert("Customer Updated Successfully");

      navigate("/customers");

    } catch (err) {

      console.log(err);

      alert("Update Failed");

    }

  };

  return (

    <MainLayout>
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Edit Customer
        </h1>

        

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded"
          >
            ← Back
          </button>

        

      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow space-y-4"
      >

        <input
          className="border p-3 rounded w-full"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          className="border p-3 rounded w-full"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          className="border p-3 rounded w-full"
          name="address"
          value={formData.address}
          onChange={handleChange}
        />

        <input
          type="date"
          className="border p-3 rounded w-full"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
        />

        <button className="bg-blue-600 text-white px-6 py-3 rounded">
          Update Customer
        </button>


      </form>

    </MainLayout>

  );

}

export default EditCustomer;