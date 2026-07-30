import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProviderProfile from "./pages/ProviderProfile";
import UploadDocuments from "./pages/UploadDocuments";
import ApplicationStatus from "./pages/ApplicationStatus";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/provider-profile" element={<ProviderProfile />} />
        <Route path="/upload-documents" element={<UploadDocuments />} />
        <Route path="/status" element={<ApplicationStatus />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;