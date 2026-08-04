import { useEffect, useState } from "react";
import CustomerLayout from "../../layouts/CustomerLayout";
import customerApi from "../../services/customerApi";

function MyDocuments() {

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {

    try {

      const res = await customerApi.get("/customer/documents");

      console.log("Documents =>", res.data.documents);

      setDocuments(res.data.documents || []);

    } catch (error) {

      console.log(error);

      alert("Failed to Load Documents");

    } finally {

      setLoading(false);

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

      <h1 className="text-3xl font-bold mb-6">
        My Documents
      </h1>

      <div className="bg-white shadow rounded-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>

              <th className="p-4 text-left">
                Document
              </th>

              <th className="p-4 text-left">
                Type
              </th>

              <th className="p-4 text-left">
                Uploaded On
              </th>

              <th className="p-4 text-left">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {documents.length === 0 ? (

              <tr>

                <td
                  colSpan="4"
                  className="text-center p-6"
                >
                  No Documents Found
                </td>

              </tr>

            ) : (

              documents.map((doc) => (

                <tr
                  key={doc.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">
                    {doc.fileName}
                  </td>

                  <td className="p-4">
                    {doc.fileName
                      ? doc.fileName.split(".").pop().toUpperCase()
                      : "N/A"}
                  </td>

                  <td className="p-4">
                    {doc.uploadedAt
                      ? new Date(doc.uploadedAt).toLocaleDateString()
                      : "-"}
                  </td>

                  <td className="p-4">

                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                    >
                      View
                    </a>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </CustomerLayout>

  );

}

export default MyDocuments;