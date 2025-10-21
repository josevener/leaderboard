import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import moment from "moment";

export default function FilterModal({ open, onClose, onApply, currentFilter }) {
  const [selectedRange, setSelectedRange] = useState(
    currentFilter?.range || "last30"
  );

  useEffect(() => {
    if (currentFilter?.range) {
      setSelectedRange(currentFilter.range);
    }
  }, [currentFilter]);

  // Compute date range dynamically
  const getDateRange = () => {
    const today = moment();
    let startDate, endDate;

    switch (selectedRange) {
      case "last30":
        startDate = moment().subtract(30, "days");
        endDate = today;
        break;
      case "last15":
        startDate = moment().subtract(15, "days");
        endDate = today;
        break;
      case "thisWeek":
        startDate = moment().startOf("week");
        endDate = moment().endOf("week");
        break;
      case "thisWeekAndLastWeek":
        startDate = moment().subtract(1, "week").startOf("week");
        endDate = moment().endOf("week");
        break;
      case "currentCutoff":
        // Example: 11–25 or 26–10 (cutoffs)
        const day = today.date();
        if (day >= 11 && day <= 25) {
          startDate = moment().date(11);
          endDate = moment().date(25);
        } 
        else if (day >= 26) {
          startDate = moment().date(26);
          endDate = moment().add(1, "month").date(10);
        } 
        else {
          startDate = moment().subtract(1, "month").date(26);
          endDate = moment().date(10);
        }
        break;
      case "currentAndLastCutoff":
        const now = today.date();
        if (now >= 11 && now <= 25) {
          // Combine 26-10 (last cutoff) + 11-25 (current)
          startDate = moment().subtract(1, "month").date(26);
          endDate = moment().date(25);
        } 
        else if (now >= 26) {
          startDate = moment().date(11);
          endDate = moment().add(1, "month").date(10);
        } 
        else {
          startDate = moment().subtract(1, "month").date(11);
          endDate = moment().date(10);
        }
        break;
      case "thisMonth":
        startDate = moment().startOf("month");
        endDate = moment().endOf("month");
        break;
      case "thisYear":
        startDate = moment().startOf("year");
        endDate = moment().endOf("year");
        break;
      default:
        // "overall"
        startDate = moment("1990-01-01");
        endDate = today;
        break;
    }

    return {
      startDate: startDate.format("YYYY-MM-DD"),
      endDate: endDate.format("YYYY-MM-DD"),
    };
  };

  const apply = () => {
    const { startDate, endDate } = getDateRange();
    onApply({ startDate, endDate, range: selectedRange });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Filter Leaderboard</DialogTitle>
      <DialogContent sx={{ width: 360 }}>
        <FormControl component="fieldset">
          <FormLabel component="legend" sx={{ mb: 1 }}>
            Date Range
          </FormLabel>
          <RadioGroup
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
          >
            <FormControlLabel
              value="last30"
              control={<Radio />}
              label="Last 30 Days"
            />
            <FormControlLabel
              value="last15"
              control={<Radio />}
              label="Last 15 Days"
            />
            <FormControlLabel
              value="thisWeek"
              control={<Radio />}
              label="This Week"
            />
            <FormControlLabel
              value="thisWeekAndLastWeek"
              control={<Radio />}
              label="This Week and Last Week"
            />
            <FormControlLabel
              value="currentCutoff"
              control={<Radio />}
              label="Current Cutoff"
            />
            <FormControlLabel
              value="currentAndLastCutoff"
              control={<Radio />}
              label="Current and Last Cutoff"
            />
            <FormControlLabel
              value="thisMonth"
              control={<Radio />}
              label="This Month"
            />
            <FormControlLabel
              value="thisYear"
              control={<Radio />}
              label="This Year"
            />
            <FormControlLabel
              value="overall"
              control={<Radio />}
              label="Overall"
            />
          </RadioGroup>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={apply} variant="contained">
          Apply
        </Button>
      </DialogActions>
    </Dialog>
  );
}
