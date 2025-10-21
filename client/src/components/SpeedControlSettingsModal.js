import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Slide,
  Box,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SpeedControl from "./SpeedControl";
import { useSpeed } from "../context/SpeedContext";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

function SpeedControlSettingsModal({ open, onClose }) {
  const { speed: currentSpeed, setSpeed } = useSpeed();
  const [pendingSpeed, setPendingSpeed] = useState(0.75);

  // Load current speed when modal opens
  useEffect(() => {
    if (open) {
      setPendingSpeed(currentSpeed || 0.75);
    }
  }, [open, currentSpeed]);

  const handleApply = () => {
    // ONLY HERE speed is applied to context/localStorage
    setSpeed(pendingSpeed);
    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  const isUnchanged = pendingSpeed === currentSpeed;

  return (
    <Dialog
      open={open}
      onClose={handleCancel}
      TransitionComponent={Transition}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "end", alignItems: "center" }}>
          <IconButton onClick={handleCancel} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <SpeedControl
          defaultSpeed={0.75}
          minSpeed={0.01}
          maxSpeed={3}
          step={0.01}
          label="Auto-Scroll Speed"
          onSpeedChange={setPendingSpeed} // Preview only
        />
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
        <Button onClick={handleCancel} variant="outlined">
          Cancel
        </Button>
        <Button 
          onClick={handleApply} 
          variant="contained"
          disabled={isUnchanged} // Disabled if no change
        >
          Apply Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default SpeedControlSettingsModal;