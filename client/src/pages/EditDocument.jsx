import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function EditDocument() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [file, setFile] = useState(null);

  useEffect(() => {
    loadDocument();
  }, []);

  const loadDocument = async () => {

    try {

      await api.get(`/documents/${id}`);

    } catch (err) {

      console.log(err);

    }

  };

  const updateDocument = async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append("document", file);

    try {

      await api.put(`/documents/${id}`, formData);

      alert("Document Updated Successfully");

      navigate("/documents");

    } catch (err) {

      console.log(err);

      alert("Update Failed");

    }

  };

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Edit Document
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
        onSubmit={updateDocument}
        className="bg-white p-8 rounded shadow space-y-4"
      >

        <input
          type="file"
          className="border p-3 rounded w-full"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />

        <button
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Update Document
        </button>

      </form>

    </MainLayout>

  );

}

export default EditDocument;