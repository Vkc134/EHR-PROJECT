// src/pages/PatientList.jsx
import { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";

const API_BASE = "http://localhost:5050/api";

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_BASE}/patients`)
      .then((res) => res.json())
      .then((data) => {
        setPatients(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <Typography variant="h6" mb={2}>
        Patient List
      </Typography>

      <Paper sx={{ p: 2 }}>
        {loading ? (
          <CircularProgress />
        ) : patients.length === 0 ? (
          <Typography>No patients found</Typography>
        ) : (
          <List>
            {patients.map((p) => (
              <ListItem
                key={p._id}
                button
                onClick={() => navigate(`/ehr/${p.patientId}`)}
              >
                <ListItemText
                  primary={p.name}
                  secondary={`ID: ${p.patientId} • ${p.age} yrs • ${p.gender}`}
                />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>
    </DashboardLayout>
  );
}
