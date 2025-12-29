import { Paper, Typography } from "@mui/material";

export default function PatientHeader({ patient }) {
  if (!patient) return null;

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6">{patient.name}</Typography>
      <Typography variant="body2">
        {patient.age} yrs • {patient.gender} • {patient.bloodGroup}
      </Typography>
      <Typography variant="caption">
        Patient ID: {patient.patientId}
      </Typography>
    </Paper>
  );
}
