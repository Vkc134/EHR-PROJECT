import { Box, Typography, Button, Stack } from "@mui/material";

export default function Topbar() {
  return (
    <Box
      sx={{
        height: 64,
        bgcolor: "white",
        px: 3,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >
      <Typography fontWeight={700}>
        Electronic Health Record
      </Typography>

      {/* DEV ROLE SWITCH */}
      <Stack direction="row" spacing={1}>
        <Button
          size="small"
          variant="outlined"
          onClick={() => {
            localStorage.setItem("role", "doctor");
            window.location.reload();
          }}
        >
          Doctor
        </Button>
        <Button
          size="small"
          variant="outlined"
          onClick={() => {
            localStorage.setItem("role", "patient");
            window.location.reload();
          }}
        >
          Patient
        </Button>
      </Stack>
    </Box>
  );
}
