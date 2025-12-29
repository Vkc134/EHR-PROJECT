import { BrowserRouter, Routes, Route } from "react-router-dom";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientEHR from "./pages/PatientEHR";
import PatientList from "./pages/PatientList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DoctorDashboard />} />
        <Route path="/ehr" element={<PatientList />} />
        <Route path="/ehr/:patientId" element={<PatientEHR />} />
        <Route path="*" element={<div>Page not found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
