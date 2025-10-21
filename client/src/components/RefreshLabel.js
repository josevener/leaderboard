import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";

export default function RefreshLabel({ lastRefresh, onManualRefresh }) {
  const formatted = lastRefresh ? lastRefresh.toLocaleString() : "-";
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Typography variant="body2" sx={{ color: "#666" }}>
        Last refresh at {formatted}
      </Typography>
      <IconButton
        size="small"
        onClick={onManualRefresh}
        aria-label="manual-refresh"
        sx={{
          color: "#fff",
          backgroundColor: "#D0C3F1",
          "&:hover": { backgroundColor: "#c7b5f0" },
        }}
      >
        <RefreshIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}
