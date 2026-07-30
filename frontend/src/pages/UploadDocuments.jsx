import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function UploadDocuments() {
  const navigate = useNavigate();

  const [files, setFiles] = useState({
    aadhar: null,
    pan: null,
    experience: null,
  });

  const handleChange = (e) => {
    setFiles({
      ...files,
      [e.target.name]: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("aadhar", files.aadhar);
    formData.append("pan", files.pan);
    formData.append("experience", files.experience);

    try {
      await API.post("/upload", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Documents Uploaded Successfully");

      navigate("/status");
    } catch (err) {
      console.log("Full Error:", err);

      if (err.response) {
        console.log("Status:", err.response.status);
        console.log("Response:", err.response.data);
        alert(err.response.data.message || "Backend Error");
      } else if (err.request) {
        console.log("No Response:", err.request);
        alert("Cannot connect to backend");
      } else {
        console.log(err.message);
        alert(err.message);
      }
    }
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "50px auto",
      }}
    >
      <h2>Upload Documents</h2>

      <form onSubmit={handleSubmit}>
        <label>Aadhar Card</label>

        <input
          type="file"
          name="aadhar"
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>PAN Card</label>

        <input
          type="file"
          name="pan"
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Experience Certificate</label>

        <input
          type="file"
          name="experience"
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <button type="submit">
          Upload Documents
        </button>
      </form>
    </div>
  );
}

export default UploadDocuments;