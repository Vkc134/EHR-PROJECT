import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  IconButton,
} from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 240;

export default function DashboardLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { label: "Dashboard", path: "/" },
    { label: "Patient EHR", path: "/ehr/P-1023" }, // sample
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* ================= SIDEBAR ================= */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#020617",
            color: "#fff",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography fontWeight={800} fontSize={18}>
            EHR System
          </Typography>
          <Typography variant="caption" color="#94a3b8">
            Role: Doctor
          </Typography>
        </Box>

        <List>
          {menu.map((item) => (
            <ListItemButton
              key={item.path}
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
              sx={{
                "&.Mui-selected": {
                  backgroundColor: "#1e293b",
                },
                "&.Mui-selected:hover": {
                  backgroundColor: "#1e293b",
                },
              }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      {/* ================= MAIN CONTENT ================= */}
      <Box sx={{ flexGrow: 1, backgroundColor: "#f8fafc" }}>
        {/* Top Bar */}
        <Box
          sx={{
            height: 64,
            px: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #e5e7eb",
            backgroundColor: "#fff",
          }}
        >
          <Typography fontWeight={700}>
            Electronic Health Record
          </Typography>

          <IconButton>
            <DarkModeIcon />
          </IconButton>
        </Box>

        {/* Page Content */}
        <Box sx={{ p: 3 }}>{children}</Box>
      </Box>
    </Box>
  );
}
