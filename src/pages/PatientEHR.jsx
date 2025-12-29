import { Grid, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import PatientHeader from "../components/PatientHeader";
import PatientSummaryCards from "../components/PatientSummaryCards";
import ClinicalTabs from "../components/ClinicalTabs";
import ClinicalSidePanel from "../components/ClinicalSidePanel";

const API_BASE = "http://localhost:5050/api";

export default function PatientEHR() {
  const { patientId } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔍 Debug (keep for now)
  console.log("Patient ID from URL:", patientId);

  useEffect(() => {
    if (!patientId) {
      setError("Invalid patient ID");
      setLoading(false);
      return;
    }

    fetch(`${API_BASE}/patients/${patientId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Patient not found");
        return res.json();
      })
      .then((data) => {
        setPatient(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [patientId]);

  /* ---------- SAFE RENDER STATES ---------- */

  if (loading) {
    return (
      <DashboardLayout>
        <Typography>Loading patient data...</Typography>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <Typography color="error">{error}</Typography>
      </DashboardLayout>
    );
  }

  if (!patient) {
    return (
      <DashboardLayout>
        <Typography>Patient not found</Typography>
      </DashboardLayout>
    );
  }

  /* ---------- MAIN UI ---------- */

  return (
    <DashboardLayout>
      {/* Header */}
      <PatientHeader patient={patient} />

      {/* Summary cards */}
      <PatientSummaryCards patient={patient} />

      {/* Main layout */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={9}>
          {/* Pass patientId safely */}
          <ClinicalTabs patientId={patientId} />
        </Grid>

        <Grid item xs={12} lg={3}>
          <ClinicalSidePanel patient={patient} />
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
