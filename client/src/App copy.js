// import React, { useState, useEffect, useCallback } from "react";
// import moment from "moment";
// import LeaderboardColumn from "./components/LeaderboardColumn";
// import FilterModal from "./components/FilterModal";
// import RefreshLabel from "./components/RefreshLabel";
// import "./App.css";
// import { Box, Grid, IconButton } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import RocketIcon from '@mui/icons-material/Rocket';
// import SpeedControlSettingsModal from "./components/SpeedControlSettingsModal";

// const APP_URL = process.env.REACT_APP_PUBLIC_API_URL;

// const initialData = {
//   featureForgers: [],
//   qualityGuardians: [],
// };

// function App() {
//   const [data, setData] = useState(initialData);
//   const [openFilter, setOpenFilter] = useState(false);
//   const [lastRefresh, setLastRefresh] = useState(new Date());
//   const [loading, setLoading] = useState(true);
//   const [openSpeedModal, setOpenSpeedModal] = useState(false);
//   const [currentFilter, setCurrentFilter] = useState({
//     range: "last30",
//     startDate: moment().subtract(30, "days").format("YYYY-MM-DD"),
//     endDate: moment().format("YYYY-MM-DD"),
//   });

//   const safeFetch = (url, options = {}) => {
//     return new Promise((resolve, reject) => {
//       try {
//         const xhr = new XMLHttpRequest();
//         xhr.open(options.method || "GET", url, true);
//         xhr.setRequestHeader("Content-Type", "application/json");
//         xhr.onload = () => {
//           if (xhr.status >= 200 && xhr.status < 300) {
//             resolve(JSON.parse(xhr.responseText));
//           } 
//           else {
//             reject({ status: xhr.status, statusText: xhr.statusText });
//           }
//         };
//         xhr.onerror = () => reject({ status: xhr.status, statusText: xhr.statusText });
//         xhr.send(options.body ? JSON.stringify(options.body) : null);
//       } 
//       catch (err) {
//         reject(err);
//       }
//     });
//   };

//   const fetchLeaderboard = useCallback(async (filter = currentFilter) => {
//     setLoading(true);
//     try {
//       const url = `${APP_URL}/api/leaderboard/filter?startDate=${filter.startDate}&endDate=${filter.endDate}`;
//       const response = await safeFetch(url);

//       setData({
//         featureForgers: (response.feature || []).map((item) =>
//           item.rank === 1 ? { ...item, title: "The Code Conqueror" } : { ...item, title: "" }
//         ),
//         qualityGuardians: (response.quality || []).map((item) =>
//           item.rank === 1 ? { ...item, title: "The Bug Buster" } : { ...item, title: "" }
//         ),
//       });

//       setLastRefresh(new Date());
//     } 
//     catch (err) {
//       console.error("Failed to fetch leaderboard:", err);
//     } 
//     finally {
//       setLoading(false);
//     }
//   }, [currentFilter]);

//   const handleApplyFilter = async ({ startDate, endDate, range }) => {
//     const newFilter = { startDate, endDate, range };
//     setCurrentFilter(newFilter);
//     await fetchLeaderboard(newFilter);
//   };

//   const reloadData = useCallback(() => {
//     fetchLeaderboard(currentFilter);
//   }, [fetchLeaderboard, currentFilter]);

//   useEffect(() => {
//     fetchLeaderboard(currentFilter);
//     const id = setInterval(() => fetchLeaderboard(currentFilter), 300000);
//     return () => clearInterval(id);
//   }, [fetchLeaderboard, currentFilter]);

//   return (
//     <Box
//       sx={{
//         background: "#fff",
//         minHeight: "100dvh",
//         height: "100dvh",
//         width: "100vw",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "space-between",
//         overflow: "hidden",
//         position: "relative",
//         boxSizing: "border-box",
//         p: 2,
//       }}
//     >
//       {/* Icons */}
//       <div>
//         <IconButton
//           onClick={() => setOpenSpeedModal(true)}
//           aria-label="speed settings"
//           sx={{
//             color: "#fff",
//             backgroundColor: "#D0C3F1",
//             position: "absolute",
//             top: 16,
//             left: 16,
//             zIndex: 10,
//             "&:hover": { backgroundColor: "#c7b5f0" },
//           }}
//         >
//           <RocketIcon />
//         </IconButton>

//         <IconButton
//           onClick={() => setOpenFilter(true)}
//           aria-label="menu"
//           sx={{
//             color: "#fff",
//             backgroundColor: "#D0C3F1",
//             position: "absolute",
//             top: 16,
//             right: 16,
//             zIndex: 10,
//             "&:hover": { backgroundColor: "#c7b5f0" },
//           }}
//         >
//           <MenuIcon />
//         </IconButton>
//       </div>

//       {/* Leaderboard Grid */}
//       <Grid
//         container
//         spacing={4}
//         justifyContent="center"
//         alignItems="stretch"
//         sx={{
//           flexGrow: 1,
//           height: "90%",
//           maxWidth: "100vw",
//           overflow: "hidden",
//           p: { xs: 1, sm: 2, md: 4 },
//         }}
//       >
//         <Grid item xs={12} md={6}>
//           <Box 
//             sx={{ 
//               display: "flex", 
//               flexDirection: "column", 
//               height: "90%", 
//               justifyContent: "space-between", 
//               alignItems: "center" 
//             }}
//           >
//             <LeaderboardColumn
//               title="(DEV) FEATURE FORGERS"
//               data={data.featureForgers}
//               pastel={{
//                 1: "#FEF1AB",
//                 2: "#FFD7EE",
//                 3: "#CEEEF8",
//                 rest: "#D0C3F1",
//               }}
//               loading={loading}
//             />
//           </Box>
//         </Grid>

//         <Grid item xs={12} md={6}>
//           <Box 
//             sx={{ 
//               display: "flex", 
//               flexDirection: "column", 
//               height: "90%", 
//               justifyContent: "space-between", 
//               alignItems: "center" 
//             }}
//           >
//             <LeaderboardColumn
//               title="(QA) QUALITY GUARDIANS"
//               data={data.qualityGuardians}
//               pastel={{
//                 1: "#FEF1AB",
//                 2: "#FFD7EE",
//                 3: "#CEEEF8",
//                 rest: "#D0C3F1",
//               }}
//               loading={loading}
//             />
//           </Box>
//         </Grid>
//       </Grid>

//       {/* Refresh Label */}
//       <Box sx={{ position: "absolute", bottom: 0, left: 16, zIndex: 5, padding: 5 }}>
//         <RefreshLabel lastRefresh={lastRefresh} onManualRefresh={reloadData} />
//       </Box>

//       {/* Modals */}
//       <FilterModal
//         open={openFilter}
//         onClose={() => setOpenFilter(false)}
//         onApply={handleApplyFilter}
//         currentFilter={currentFilter}
//       />

//       <SpeedControlSettingsModal
//         open={openSpeedModal}
//         onClose={() => setOpenSpeedModal(false)}
//       />
//     </Box>
//   );
// }

// export default App;