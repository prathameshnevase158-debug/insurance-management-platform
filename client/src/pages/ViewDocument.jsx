import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function ViewDocument() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [document, setDocument] = useState(null);

  useEffect(() => {
    loadDocument();
  }, []);

  const loadDocument = async () => {

    try {

      const res = await api.get(`/documents/${id}`);

      setDocument(res.data.document);

    } catch (err) {

      console.log(err);

    }

  };

  if (!document) {

    return (
      <MainLayout>
        <p className="text-center mt-10">Loading...</p>
      </MainLayout>
    );

  }

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Document Details
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded"
        >
          ← Back
        </button>

      </div>

      <div className="bg-white p-8 rounded shadow space-y-5">

        <div>
          <strong>Customer :</strong>{" "}
          {document.customer?.user?.name}
        </div>

        <div>
          <strong>File Name :</strong>{" "}
          {document.fileName}
        </div>

<div>
  <strong>Document :</strong>

  <br />

  <a
    href={`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/${document.filePath.replace(/\\/g, "/")}`}
    target="_blank"
    rel="noreferrer"
    className="text-blue-600 underline"
  >
    View / Download
  </a>

</div>

      </div>

    </MainLayout>

  );

}

export default ViewDocument;
