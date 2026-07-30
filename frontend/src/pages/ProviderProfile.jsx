import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function ProviderProfile() {
  const navigate = useNavigate();

  const [provider, setProvider] = useState({
    serviceName: "",
    description: "",
    category: "",
    experience: "",
    phone: "",
    address: "",
    price: "",
  });

  const handleChange = (e) => {
    setProvider({
      ...provider,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/providers", provider, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      alert("Provider Profile Saved Successfully");

      navigate("/upload-documents");
    } catch (err) {
      console.log(err);

      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Server Error");
      }
    }
  };

  return (
    <div
      style={{
        width: "600px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Provider Profile</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="serviceName"
          placeholder="Service Name"
          value={provider.serviceName}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={provider.description}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={provider.category}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="number"
          name="experience"
          placeholder="Experience"
          value={provider.experience}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={provider.phone}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={provider.address}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={provider.price}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          Save Profile
        </button>

      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
};

export default ProviderProfile;