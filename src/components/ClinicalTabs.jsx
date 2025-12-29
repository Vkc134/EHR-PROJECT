import { useState } from "react";
import {
  Paper,
  Tabs,
  Tab,
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Grid,
} from "@mui/material";

/* ---------------- MOCK DATA ---------------- */

const encounters = [
  {
    date: "12 Dec 2025",
    type: "OPD",
    doctor: "Dr. Rajesh Kumar",
    diagnosis: "Viral Fever",
    status: "Completed",
  },
  {
    date: "28 Nov 2025",
    type: "OPD",
    doctor: "Dr. Anjali Sharma",
    diagnosis: "Gastritis",
    status: "Completed",
  },
];

const prescriptions = [
  {
    date: "12 Dec 2025",
    medicine: "Paracetamol",
    dosage: "500 mg",
    frequency: "2× daily",
    duration: "3 days",
    doctor: "Dr. Rajesh Kumar",
  },
];

const investigations = [
  {
    date: "13 Dec 2025",
    type: "Blood Test",
    status: "Reviewed",
  },
  {
    date: "29 Nov 2025",
    type: "Ultrasound",
    status: "Pending",
  },
];

export default function ClinicalTabs() {
  const [tab, setTab] = useState(0);

  return (
    <Paper sx={{ borderRadius: 3 }}>
      <Tabs
        value={tab}
        onChange={(e, v) => setTab(v)}
        sx={{ borderBottom: 1, borderColor: "divider" }}
      >
        <Tab label="Clinical Overview" />
        <Tab label="Encounters" />
        <Tab label="Prescriptions" />
        <Tab label="Investigations" />
      </Tabs>

      <Box sx={{ p: 3 }}>
        {/* -------- OVERVIEW -------- */}
        {tab === 0 && (
          <>
            <Typography fontWeight={700} mb={2}>
              Clinical Summary
            </Typography>

            <Typography variant="body2">Chief Complaint: Fever</Typography>
            <Typography variant="body2">Allergies: None</Typography>
            <Typography variant="body2">Chronic Conditions: None</Typography>

            <VitalsSection />
          </>
        )}

        {/* -------- ENCOUNTERS -------- */}
        {tab === 1 && (
          <Table>
            <TableHead sx={{ bgcolor: "#f1f5f9" }}>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Doctor</TableCell>
                <TableCell>Diagnosis</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {encounters.map((e, i) => (
                <TableRow key={i}>
                  <TableCell>{e.date}</TableCell>
                  <TableCell>{e.type}</TableCell>
                  <TableCell>{e.doctor}</TableCell>
                  <TableCell>{e.diagnosis}</TableCell>
                  <TableCell>
                    <Chip label={e.status} color="success" size="small" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {/* -------- PRESCRIPTIONS -------- */}
        {tab === 2 && (
          <Table>
            <TableHead sx={{ bgcolor: "#f1f5f9" }}>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Medicine</TableCell>
                <TableCell>Dosage</TableCell>
                <TableCell>Frequency</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Doctor</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {prescriptions.map((p, i) => (
                <TableRow key={i}>
                  <TableCell>{p.date}</TableCell>
                  <TableCell>{p.medicine}</TableCell>
                  <TableCell>{p.dosage}</TableCell>
                  <TableCell>{p.frequency}</TableCell>
                  <TableCell>{p.duration}</TableCell>
                  <TableCell>{p.doctor}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {/* -------- INVESTIGATIONS -------- */}
        {tab === 3 && (
          <Table>
            <TableHead sx={{ bgcolor: "#f1f5f9" }}>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Test</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {investigations.map((i, idx) => (
                <TableRow key={idx}>
                  <TableCell>{i.date}</TableCell>
                  <TableCell>{i.type}</TableCell>
                  <TableCell>
                    <Chip
                      label={i.status}
                      color={i.status === "Reviewed" ? "success" : "warning"}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Box>
    </Paper>
  );
}

/* -------- VITALS -------- */

function VitalsSection() {
  const vitals = [
    { label: "BP", value: "120 / 80 mmHg" },
    { label: "Heart Rate", value: "78 bpm" },
    { label: "Temperature", value: "98.6 °F" },
    { label: "Weight", value: "70 kg" },
    { label: "Blood Sugar", value: "110 mg/dL" },
  ];

  return (
    <>
      <Typography fontWeight={700} mt={4} mb={2}>
        Vitals & Measurements
      </Typography>

      <Grid container spacing={2}>
        {vitals.map((v) => (
          <Grid item xs={6} md={2.4} key={v.label}>
            <Paper sx={{ p: 2, borderRadius: 3, textAlign: "center" }}>
              <Typography variant="caption" color="text.secondary">
                {v.label}
              </Typography>
              <Typography fontWeight={700}>{v.value}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
