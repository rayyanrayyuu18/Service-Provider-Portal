import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [providers, setProviders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async () => {
    try {
      const res = await API.get("/providers");
      setProviders(res.data.providers);
    } catch (err) {
      console.log(err);
      alert("Failed to load providers");
    }
  };

  const approveProvider = async (id) => {
    try {
      await API.put(`/admin/providers/${id}/approve`);
      alert("Provider Approved Successfully");
      fetchProviders();
    } catch (err) {
      console.log(err);
      alert("Approval Failed");
    }
  };

  const rejectProvider = async (id) => {
    const rejectionRemark = prompt("Enter rejection reason:");

    if (!rejectionRemark) return;

    try {
      await API.put(`/admin/providers/${id}/reject`, {
        rejectionRemark,
      });

      alert("Provider Rejected Successfully");

      fetchProviders();
    } catch (err) {
      console.log(err);
      alert("Rejection Failed");
    }
  };

  const viewDocuments = (provider) => {
    let hasDocuments = false;

    if (provider.aadhaar) {
      window.open(
        `http://localhost:5000/uploads/${provider.aadhaar}`,
        "_blank"
      );
      hasDocuments = true;
    }

    if (provider.pan) {
      window.open(
        `http://localhost:5000/uploads/${provider.pan}`,
        "_blank"
      );
      hasDocuments = true;
    }

    if (provider.experienceCertificate) {
      window.open(
        `http://localhost:5000/uploads/${provider.experienceCertificate}`,
        "_blank"
      );
      hasDocuments = true;
    }

    if (!hasDocuments) {
      alert("No documents uploaded.");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged Out Successfully");

    window.location.href = "/login";
  };

  return (    <div
      style={{
        width: "95%",
        margin: "30px auto",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2>Admin Dashboard</h2>

        <button
          onClick={logout}
          style={{
            background: "red",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Search Provider..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
          }}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            padding: "10px",
          }}
        >
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={{
            padding: "10px",
          }}
        >
          <option value="">All Categories</option>
          <option value="Electrical">Electrical</option>
          <option value="Mechanical">Mechanical</option>
          <option value="Plumbing">Plumbing</option>
          <option value="Painting">Painting</option>
          <option value="Cleaning">Cleaning</option>
          <option value="Carpentry">Carpentry</option>
        </select>
      </div>

      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        width="100%"
      >
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Service</th>
            <th>Category</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Documents</th>
            <th>Approve</th>
            <th>Reject</th>
          </tr>
        </thead>

        <tbody>
          {providers
            .filter((provider) =>
              provider.user?.name
                ?.toLowerCase()
                .includes(search.toLowerCase())
            )
            .filter((provider) =>
              statusFilter === ""
                ? true
                : provider.status === statusFilter
            )
            .filter((provider) =>
              categoryFilter === ""
                ? true
                : provider.category === categoryFilter
            )
            .map((provider) => (              <tr key={provider._id}>
                <td>
  {provider.image ? (
    <img
      src={`http://localhost:5000/uploads/${provider.image}`}
      alt="Profile"
      width="60"
      height="60"
      style={{
        borderRadius: "50%",
        objectFit: "cover",
      }}
    />
  ) : (
    "No Image"
  )}
</td>

<td>
  {provider.user ? provider.user.name : "N/A"}
</td>

                <td>{provider.serviceName}</td>

                <td>{provider.category}</td>

                <td>{provider.phone}</td>

                <td>
                  <b
                    style={{
                      color:
                        provider.status === "Approved"
                          ? "green"
                          : provider.status === "Rejected"
                          ? "red"
                          : "orange",
                    }}
                  >
                    {provider.status}
                  </b>
                </td>

                <td>
                  <button
                    onClick={() => viewDocuments(provider)}
                    style={{
                      background: "#007bff",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      cursor: "pointer",
                    }}
                  >
                    View Documents
                  </button>
                </td>

                <td>
                  <button
                    onClick={() =>
                      approveProvider(provider._id)
                    }
                    style={{
                      background: "green",
                      color: "white",
                      border: "none",
                      padding: "8px 15px",
                      cursor: "pointer",
                    }}
                  >
                    Approve
                  </button>
                </td>

                <td>
                  <button
                    onClick={() =>
                      rejectProvider(provider._id)
                    }
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "8px 15px",
                      cursor: "pointer",
                    }}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;