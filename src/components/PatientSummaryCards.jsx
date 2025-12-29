import { Grid, Paper, Typography } from "@mui/material";

export default function PatientSummaryCards({ patient }) {
  if (!patient) return null;

  const cards = [
    {
      title: "Age",
      value: `${patient.age} yrs`,
    },
    {
      title: "Blood Group",
      value: patient.bloodGroup || "—",
    },
    {
      title: "Gender",
      value: patient.gender || "—",
    },
    {
      title: "Patient ID",
      value: patient.patientId,
    },
    {
      title: "Contact",
      value: patient.phone || "—",
    },
  ];

  return (
    <Grid container spacing={2} mb={3}>
      {cards.map((card) => (
        <Grid item xs={12} sm={6} md={2.4} key={card.title}>
          <Paper
            sx={{
              p: 2,
              borderRadius: 3,
              height: "100%",
              boxShadow: "0 6px 18px rgba(0,0,0,0.05)",
            }}
          >
            <Typography
              variant="caption"
              color="text.secondary"
              gutterBottom
            >
              {card.title}
            </Typography>

            <Typography fontWeight={700}>
              {card.value}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
