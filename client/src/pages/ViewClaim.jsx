import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function ViewClaim() {

  const { id } = useParams();

  const [claim, setClaim] = useState(null);

  useEffect(() => {
    loadClaim();
  }, []);

  const loadClaim = async () => {

    try {

      const res = await api.get(`/claims/${id}`);

      setClaim(res.data.claim);

    } catch (err) {

      console.log(err);

    }

  };

  if (!claim) {

    return (
      <MainLayout>
        <p className="text-center mt-10">
          Loading...
        </p>
      </MainLayout>
    );

  }

  return (

    <MainLayout>

      <div className="flex justify-between mb-6">

        <h1 className="text-3xl font-bold">
          Claim Details
        </h1>

        <Link
          to="/claims"
          className="bg-gray-600 text-white px-4 py-2 rounded"
        >
          ←Back
        </Link>

      </div>

      <div className="bg-white rounded shadow p-8 space-y-4">

        <div>
          <strong>Customer :</strong>{" "}
          {claim.policy?.customer?.user?.name}
        </div>

        <div>
          <strong>Policy Number :</strong>{" "}
          {claim.policy?.policyNumber}
        </div>

        <div>
          <strong>Claim Amount :</strong>{" "}
          ₹ {Number(claim.claimAmount).toLocaleString("en-IN")}
        </div>

        <div>
          <strong>Status :</strong>{" "}
          {claim.status}
        </div>

        <div>
          <strong>Reason :</strong>
          <br />
          {claim.reason}
        </div>

      </div>

    </MainLayout>

  );

}

export default ViewClaim;