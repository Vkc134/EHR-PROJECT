import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import useRole from "../hooks/useRole";

export default function Sidebar() {
  const navigate = useNavigate();
  const role = useRole();

  return (
    <Box
      sx={{
        width: 240,
        bgcolor: "#020617",
        color: "white",
        p: 2,
      }}
    >
      <Typography variant="h6" mb={3}>
        EHR System
      </Typography>

      <Typography variant="caption" sx={{ opacity: 0.6 }}>
        ROLE: {role.toUpperCase()}
      </Typography>

      <List sx={{ mt: 2 }}>
        {role === "doctor" && (
          <ListItemButton
            sx={menuStyle}
            onClick={() => navigate("/")}
          >
            <ListItemText primary="Dashboard" />
          </ListItemButton>
        )}

        <ListItemButton
          sx={menuStyle}
          onClick={() => navigate("/ehr")}
        >
          <ListItemText primary="Patient EHR" />
        </ListItemButton>
      </List>
    </Box>
  );
}

const menuStyle = {
  borderRadius: 2,
  mb: 1,
  "&:hover": {
    bgcolor: "rgba(255,255,255,0.12)",
  },
};
