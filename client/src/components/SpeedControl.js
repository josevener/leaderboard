import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Slider,
  Typography,
  Button,
  Chip,
  Paper,
} from "@mui/material";
import SpeedIcon from "@mui/icons-material/Speed";

function SpeedControl({
  defaultSpeed = 0.75,
  minSpeed = 0.01,
  maxSpeed = 3,
  step = 0.01,
  label = "Scroll Speed",
  onSpeedChange,
}) {
  const [speed, setSpeed] = useState(defaultSpeed);

  // Load initial speed
  useEffect(() => {
    const saved = localStorage.getItem('scrollSpeed');
    if (saved) {
      const parsed = parseFloat(saved);
      if (!isNaN(parsed) && parsed >= minSpeed && parsed <= maxSpeed) {
        setSpeed(parsed);
        onSpeedChange?.(parsed);
      }
    }
  }, [minSpeed, maxSpeed, onSpeedChange]);

  const handleSliderChange = useCallback((event, newValue) => {
    const value = parseFloat(newValue);
    setSpeed(value);
    onSpeedChange?.(value); // Preview only - doesn't save yet
  }, [onSpeedChange]);

  const presets = [
    { value: 0.25, label: "Slow" },
    { value: 0.75, label: "Normal" },
    { value: 1.5, label: "Fast" },
    { value: 3, label: "Turbo" },
  ];

  const getSpeedDescription = (speedValue) => {
    if (speedValue <= 0.1) return "Paused";
    if (speedValue <= 0.5) return "Very Slow";
    if (speedValue <= 1) return "Slow";
    if (speedValue <= 1.5) return "Normal";
    if (speedValue <= 2.5) return "Fast";
    return "Very Fast";
  };

  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        borderRadius: 2,
        background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
      }}
    >
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 3, gap: 1 }}>
        <SpeedIcon color="primary" />
        <Typography variant="h6" fontWeight={600}>
          {label}
        </Typography>
      </Box>

      {/* Current Speed Display */}
      <Box sx={{ mb: 3, textAlign: "center" }}>
        <Chip
          label={`${speed.toFixed(2)}x`}
          size="large"
          color={speed === 0.75 ? "success" : "primary"}
          sx={{
            fontSize: "1.2rem",
            fontWeight: 700,
            height: 52,
            mb: 1,
          }}
        />
        <Typography variant="body2" color="text.secondary">
          {getSpeedDescription(speed)} scrolling
        </Typography>
      </Box>

      {/* Slider */}
      <Box sx={{ mb: 3 }}>
        <Slider
          value={speed}
          onChange={handleSliderChange}
          min={minSpeed}
          max={maxSpeed}
          step={step}
          marks={[
            { value: minSpeed, label: `${minSpeed}x` },
            { value: 0.75, label: "Default" },
            { value: maxSpeed, label: `${maxSpeed}x` },
          ]}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => `${value.toFixed(2)}x`}
          sx={{
            color: "primary",
            height: 8,
            '& .MuiSlider-track': { border: 'none' },
            '& .MuiSlider-thumb': {
              height: 24,
              width: 24,
              transition: 'all 0.2s ease',
              '&:hover': {
                boxShadow: '0 0 0 8px rgba(25, 118, 210, 0.16)',
              }
            }
          }}
        />
      </Box>

      {/* Preset Buttons */}
      <Box>
        <Typography variant="caption" display="block" gutterBottom color="text.secondary">
          Quick Presets:
        </Typography>
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          {presets.map((preset) => (
            <Button
              key={preset.value}
              variant={speed === preset.value ? "contained" : "outlined"}
              size="small"
              onClick={() => handleSliderChange(null, preset.value)}
              sx={{
                minWidth: 72,
                textTransform: 'none',
                fontSize: '0.75rem'
              }}
            >
              {preset.label}
            </Button>
          ))}
        </Box>
      </Box>
    </Paper>
  );
}

export default SpeedControl;