import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomerLayout from "../../layouts/CustomerLayout";
import customerApi from "../../services/customerApi";

function RaiseClaim() {

  const navigate = useNavigate();

  const [policies, setPolicies] = useState([]);

  const [formData, setFormData] = useState({
    policyId: "",
    claimAmount: "",
    reason: "",
  });

  useEffect(() => {
    loadPolicies();
  }, []);

  const loadPolicies = async () => {

    try {

      const res = await customerApi.get("/customer/policies");

      setPolicies(res.data.policies || []);

    } catch (error) {

      console.log(error);

    }

  };

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await customerApi.post("/customer/claims", formData);

      alert("Claim Submitted Successfully");

      navigate("/customer/claims");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Something went wrong"
      );

    }

  };

  return (

    <CustomerLayout>

      <h1 className="text-3xl font-bold mb-6">

        Raise Claim

      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-lg p-8 space-y-5"
      >

        <select
          name="policyId"
          value={formData.policyId}
          onChange={handleChange}
          className="border w-full p-3 rounded"
          required
        >

          <option value="">

            Select Policy

          </option>

          {policies.map((policy) => (

            <option
              key={policy.id}
              value={policy.id}
            >

              {policy.policyNumber} - {policy.policyType}

            </option>

          ))}

        </select>

        <input
          type="number"
          name="claimAmount"
          placeholder="Claim Amount"
          value={formData.claimAmount}
          onChange={handleChange}
          className="border w-full p-3 rounded"
          required
        />

        <textarea
          name="reason"
          placeholder="Reason"
          value={formData.reason}
          onChange={handleChange}
          className="border w-full p-3 rounded"
          rows="5"
          required
        />

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded"
        >

          Submit Claim

        </button>

      </form>

    </CustomerLayout>

  );

}

export default RaiseClaim;