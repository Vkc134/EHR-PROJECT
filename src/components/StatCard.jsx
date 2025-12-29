import { Grid, Paper, Typography, Box } from "@mui/material";
import AnimatedNumber from "./AnimatedNumber";

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  color = "#2563eb",
}) {
  return (
    <Grid item xs={12} sm={6} md={3}>
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          height: "100%",
          transition: "all 0.25s ease",
          "&:hover": {
            boxShadow: 3,
            transform: "translateY(-2px)",
          },
        }}
      >
        {/* Header */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={1.5}
        >
          <Typography
            variant="caption"
            sx={{
              fontWeight: 600,
              letterSpacing: 0.6,
              textTransform: "uppercase",
              color: "text.secondary",
            }}
          >
            {title}
          </Typography>

          {icon && (
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: "10px",
                backgroundColor: `${color}20`,
                color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              {icon}
            </Box>
          )}
        </Box>

        {/* Value */}
        <Typography variant="h4" fontWeight={800}>
          <AnimatedNumber value={value} />
        </Typography>

        {/* Subtitle */}
        {subtitle && (
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            {subtitle}
          </Typography>
        )}
      </Paper>
    </Grid>
  );
}
