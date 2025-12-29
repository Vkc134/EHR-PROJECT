import { useEffect, useState } from "react";
import {
  Grid,
  Typography,
  Paper,
  Button,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/StatCard";

const API_BASE = "http://localhost:5050/api";

export default function DoctorDashboard() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");

  /* ================= FETCH PATIENTS ================= */
  useEffect(() => {
    fetch(`${API_BASE}/patients`)
      .then((res) => res.json())
      .then(setPatients)
      .catch(console.error);
  }, []);

  const todayAppointments = patients.slice(0, 5);

  const filteredPatients = patients.filter((p) =>
    `${p.name} ${p.patientId} ${p.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      {/* ================= PAGE TITLE ================= */}
      <Typography variant="h5" fontWeight={800} mb={3}>
        Doctor Dashboard
      </Typography>

      {/* ================= STAT CARDS ================= */}
      <Grid container spacing={2} mb={3}>
        <StatCard title="Total Patients" value={patients.length} icon="👥" />
        <StatCard title="Today" value={todayAppointments.length} icon="🗓️" />
        <StatCard title="Pending Reports" value={5} icon="🧪" />
        <StatCard title="Completed" value={19} icon="✅" />
      </Grid>

      {/* ================= DOCTOR WORKSPACE BAR ================= */}
      <Paper
        sx={{
          p: 2,
          mb: 3,
          display: "flex",
          alignItems: "center",
          gap: 2,
          borderRadius: 2,
        }}
      >
        <Typography fontWeight={700}>
          Doctor Workspace
        </Typography>

        {/* 🔍 INLINE SEARCH */}
        <TextField
          size="small"
          placeholder="Search patient (name / ID / phone)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: 280, ml: 2 }}
        />

        {/* Push buttons to right */}
        <div style={{ flexGrow: 1 }} />

        <Button size="small" variant="contained">
          + New Patient
        </Button>
        <Button size="small" variant="outlined">
          Record Vitals
        </Button>
        <Button size="small" variant="outlined">
          Add Prescription
        </Button>
      </Paper>

      {/* ================= SEARCH RESULTS (INLINE) ================= */}
      {search && (
        <Paper sx={{ mb: 3, p: 1.5 }}>
          {filteredPatients.slice(0, 5).map((p) => (
            <Button
              key={p._id}
              fullWidth
              variant="text"
              onClick={() => navigate(`/ehr/${p.patientId}`)}
              sx={{ justifyContent: "flex-start" }}
            >
              {p.name} • {p.patientId} • {p.phone}
            </Button>
          ))}

          {filteredPatients.length === 0 && (
            <Typography variant="body2" color="text.secondary">
              No patients found
            </Typography>
          )}
        </Paper>
      )}

      {/* ================= TODAY'S APPOINTMENTS (FULL WIDTH) ================= */}
      <Grid container>
        <Grid item xs={12}>
          <Paper sx={{ p: 2.5 }}>
            <Typography fontWeight={700} mb={2}>
              Today’s Appointments
            </Typography>

            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Patient</TableCell>
                  <TableCell>ID</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {todayAppointments.map((p) => (
                  <TableRow key={p._id} hover>
                    <TableCell>{p.name}</TableCell>
                    <TableCell>{p.patientId}</TableCell>
                    <TableCell>
                      <Chip label="Waiting" color="warning" size="small" />
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => navigate(`/ehr/${p.patientId}`)}
                      >
                        Open EHR
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}

                {todayAppointments.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4}>
                      <Typography variant="body2" color="text.secondary">
                        No appointments today
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Paper>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
  