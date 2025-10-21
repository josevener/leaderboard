import React, { useRef, useEffect, useState } from "react";
import { Box, Typography, Paper, Skeleton } from "@mui/material";
import LeaderboardCard from "./LeaderboardCard";
import { useSpeed } from "../context/SpeedContext";

export default function LeaderboardColumn({
  title,
  data = [],
  pastel,
  loading,
}) {
  const scrollRef = useRef(null);
  const listRef = useRef(null);
  const [duplicationCount, setDuplicationCount] = useState(1);
  const [shouldScroll, setShouldScroll] = useState(false);

  const { speed } = useSpeed(); // Gets speed from context

  // Calculate duplication & scrolling need
  useEffect(() => {
    if (loading) return;

    const el = scrollRef.current;
    const list = listRef.current;
    if (!el || !list) return;

    const calculateDuplication = () => {
      const listHeight = list.scrollHeight;
      const containerHeight = el.clientHeight;

      // Case 1: No items or empty list
      if (listHeight === 0) {
        setShouldScroll(false);
        setDuplicationCount(1);
        return;
      }

      // Case 2: Content fits — no scrolling or duplication
      if (listHeight <= containerHeight) {
        setShouldScroll(false);
        setDuplicationCount(1);
        return;
      }

      // Case 3: Content taller than container — enable scrolling
      setShouldScroll(true);

      // Duplicate just enough for a smooth wraparound
      // The list should at least be twice the container height for seamless looping
      const count = Math.ceil((containerHeight * 3) / listHeight);
      setDuplicationCount(count);
    };

    calculateDuplication();
    window.addEventListener("resize", calculateDuplication);
    return () => window.removeEventListener("resize", calculateDuplication);
  }, [data, loading]);

  // SMOOTH AUTO-SCROLL - Fixed Logic
  useEffect(() => {
    if (loading || !shouldScroll || speed <= 0) return;

    const el = scrollRef.current;
    const list = listRef.current;
    if (!el || !list) return;

    let pos = 0;
    let rafId;

    const step = () => {
      pos += speed;

      // If we've scrolled past the end of all duplicates, wrap back to top seamlessly
      if (pos >= list.scrollHeight - el.clientHeight) {
        pos = 0;
      }

      el.scrollTop = pos;
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [shouldScroll, loading, speed]);

  // Build duplicated items for seamless loop
  const scrollableItems = data.slice(3);
  const scrollingItems =
    scrollableItems.length > 0
      ? Array(duplicationCount)
          .fill(null)
          .flatMap(() => scrollableItems)
      : [];

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 3,
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, textAlign: "center", color: "#666", mb: 3 }}
      >
        {title}
      </Typography>

      {loading ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {[...Array(6)].map((_, i) => (
            <Skeleton
              key={i}
              variant="rounded"
              width="100%"
              height={60}
              animation="wave"
              sx={{ borderRadius: 2, backgroundColor: "rgba(0,0,0,0.06)" }}
            />
          ))}
        </Box>
      ) : (
        <>
          {/* Top 3 Static */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 1 }}>
            {data.slice(0, 3).map((item) => (
              <LeaderboardCard
                key={item.rank}
                item={item}
                fontColor={pastel[item.rank]}
                bg={pastel[item.rank]}
                highlight
              />
            ))}
          </Box>

          {/* Scrollable Section */}
          <Box
            sx={{
              height: {
                xs: "18vh",
                sm: "23vh",
                md: "28vh",
                lg: "30vh",
                xl: "60vh",
              },
              overflowY: "hidden",
              marginTop: 4,
              borderRadius: 2,
              position: "relative",
            }}
            ref={scrollRef}
          >
            <div ref={listRef}>
              {scrollingItems.map((item, idx) => (
                <LeaderboardCard
                  key={`${item.rank}-${idx}`}
                  item={item}
                  fontColor={pastel.rest}
                  bg={pastel.rest}
                />
              ))}
            </div>
          </Box>
        </>
      )}
    </Paper>
  );
}
