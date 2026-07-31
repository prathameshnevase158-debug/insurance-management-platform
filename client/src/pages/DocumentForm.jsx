import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function DocumentForm() {

  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {

    try {

      const res = await api.get("/customers");

      setCustomers(res.data.customers || []);

    } catch (err) {

      console.log(err);

    }

  };

  const saveDocument = async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append("customerId", customerId);
    formData.append("document", file);

    try {

      await api.post("/documents", formData);

      alert("Document Uploaded Successfully");

      navigate("/documents");

    } catch (err) {

      console.log(err);

      alert(err.response?.data?.message || "Upload Failed");

    }

  };

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Upload Document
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
        onSubmit={saveDocument}
        className="bg-white p-8 rounded-lg shadow space-y-5"
      >

        <select
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          className="border w-full p-3 rounded"
          required
        >

          <option value="">
            Select Customer
          </option>

          {customers.map((c) => (

            <option
              key={c.customer.id}
              value={c.customer.id}
            >
              {c.name}
            </option>

          ))}

        </select>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="border w-full p-3 rounded"
          required
        />

        <div className="flex gap-4 pt-2">

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
          >
            Upload Document
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg"
          >
            Cancel
          </button>

        </div>

      </form>

    </MainLayout>

  );

}

export default DocumentForm;