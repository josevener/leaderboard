import React from "react";
import { Box, Typography } from "@mui/material";

export default function LeaderboardCard({
  item,
  fontColor = "#D0C3F1",
  bg = "#D0C3F1",
  highlight = false,
}) {
  const { rank, name, title, score, deduction } = item;
  const hasDeduction = deduction !== null && deduction > 0;
  const isNegativeScore = score < 0;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        p: 1.25,
        paddingY: rank === 1 ? 2.5 : 1.25,
        borderRadius: 2,
        width: {
          xs: "90%",
          sm: "500px",
          md: "550px",
          lg: "650px",
          xl: "700px",
        },
        maxWidth: "100%",
        mb: 1,
        background: bg,
        boxShadow: highlight ? "0 6px 18px rgba(0,0,0,0.06)" : "none",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Left: Rank + Name */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, zIndex: 1, flex: 1 }}>
        <Box
          sx={{
            width: rank === 1 ? 55 : 44,
            height: rank === 1 ? 55 : 44,
            fontSize: rank === 1 ? 30 : 22,
            color: fontColor,
            borderRadius: "12px",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          {rank}
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant={rank === 1 ? "h5" : "h6"}
            noWrap
            sx={{
              fontWeight: rank === 1 ? 800 : 700,
              color: rank > 3 ? "#fff" : "#444",
              mb: 0.25,
              maxWidth: "100%",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {name}
          </Typography>
          {title && (
            <Typography
              variant="body2"
              sx={{
                color: "#666",
                fontSize: "0.9rem",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: "100%",
              }}
            >
              {title}
            </Typography>
          )}
        </Box>
      </Box>

      {/* Right: Deduction + Score */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: 1,
          zIndex: 1,
          flexShrink: 0,
          minHeight: 44,
          minWidth: 150,
        }}
      >
        {/* Deduction Badge (left of score) */}
        {hasDeduction && (
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              px: 0.8,
              py: 0.3,
              background: "rgba(244, 67, 54, 0.12)",
              borderRadius: 1.25,
              border: "1px solid rgba(244, 67, 54, 0.4)",
              boxShadow: "0 1px 4px rgba(244, 67, 54, 0.15)",
              height: 26,
              minWidth: 55,
            }}
          >
            <Typography
              sx={{
                color: "#d32f2f",
                fontSize: rank === 1 ? "1.5rem" : "1.25rem",
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              −{deduction}
            </Typography>
          </Box>
        )}

        {/* Score (right of deduction) */}
        <Box
          sx={{
            minWidth: 70,
            textAlign: "right",
          }}
        >
          <Typography
            variant={rank === 1 ? "h4" : "h5"}
            sx={{
              fontStyle: "italic",
              fontWeight: rank === 1 ? 700 : 800,
              color: isNegativeScore ? "#d32f2f" : "#333",
              lineHeight: 1.2,
              whiteSpace: "nowrap",
            }}
          >
            {score}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
