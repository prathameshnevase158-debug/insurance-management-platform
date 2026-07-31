import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function Documents() {

  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadDocuments();
  }, [search]);

  const loadDocuments = async () => {

    try {

      const res = await api.get("/documents", {
        params: {
          search,
        },
      });

      setDocuments(res.data.documents || []);

    } catch (err) {

      console.log(err);

    }

  };

  const deleteDocument = async (id) => {

    if (!window.confirm("Delete Document?")) return;

    try {

      await api.delete(`/documents/${id}`);

      alert("Document Deleted Successfully");

      loadDocuments();

    } catch (err) {

      console.log(err);

      alert(err.response?.data?.message || "Delete Failed");

    }

  };

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Documents
        </h1>

        <Link
          to="/documents/add"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
        >
          + Upload Document
        </Link>

      </div>

      <div className="mb-5">

        <input
          type="text"
          placeholder="Search Customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-4 py-2 w-80"
        />

      </div>

      <div className="bg-white rounded shadow overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3">ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">File Name</th>
              <th className="p-3">Actions</th>

            </tr>

          </thead>

          <tbody>

            {documents.length > 0 ? (

              documents.map((doc) => (

                <tr
                  key={doc.id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="p-3 whitespace-nowrap">
                    {doc.id}
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {doc.customer?.user?.name}
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {doc.fileName}
                  </td>

                  <td className="p-3 whitespace-nowrap">

                    <div className="flex items-center gap-2">

                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
                      >
                        View
                      </a>

                      <button
                        onClick={() => deleteDocument(doc.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="4"
                  className="text-center p-8"
                >
                  No Documents Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </MainLayout>

  );

}

export default Documents;