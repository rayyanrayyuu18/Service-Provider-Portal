import { useEffect, useState } from "react";
import API from "../services/api";

function ApplicationStatus() {
  const [provider, setProvider] = useState(null);

  useEffect(() => {
    loadApplication();
  }, []);

  const loadApplication = async () => {
    try {
      const res = await API.get("/providers/myapplication");

      setProvider(res.data.provider);
    } catch (err) {
      console.log(err);
      alert("No Application Found");
    }
  };

  return (
    <div
      style={{
        width: "700px",
        margin: "50px auto",
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "30px",
      }}
    >
      <h2>Application Status</h2>

      {provider ? (
        <>
          <p>
            <b>Service:</b> {provider.serviceName}
          </p>

          <p>
            <b>Category:</b> {provider.category}
          </p>

          <p>
            <b>Experience:</b> {provider.experience} Years
          </p>

          <p>
            <b>Phone:</b> {provider.phone}
          </p>

          <p>
            <b>Status:</b>
            <span
              style={{
                marginLeft: "10px",
                fontWeight: "bold",
                color:
                  provider.status === "Approved"
                    ? "green"
                    : provider.status === "Rejected"
                    ? "red"
                    : "orange",
              }}
            >
              {provider.status}
            </span>
          </p>

          {provider.status === "Rejected" && (
            <p>
              <b>Reason:</b>
              <span
                style={{
                  color: "red",
                  marginLeft: "10px",
                }}
              >
                {provider.rejectionRemark}
              </span>
            </p>
          )}
        </>
      ) : (
        <h3>No Application Found</h3>
      )}
    </div>
  );
}

export default ApplicationStatus;