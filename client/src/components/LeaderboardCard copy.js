// import React from "react";
// import { Box, Typography } from "@mui/material";

// export default function LeaderboardCard({
//   item,
//   fontColor = "#D0C3F1",
//   bg = "#D0C3F1",
//   highlight = false,
// }) {
//   const { rank, name, title, score, deduction } = item;
//   const hasDeduction = deduction !== null && deduction > 0;
//   const isNegativeScore = score < 0;

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "space-between",
//         p: 1.25,
//         paddingY: rank === 1 ? 2.5 : 1.25,
//         borderRadius: 2,
//         width: {
//           xs: "90%",
//           sm: "500px",
//           md: "550px",
//           lg: "650px",
//           xl: "700px",
//         },
//         maxWidth: "100%",
//         mb: 1,
//         background: bg,
//         boxShadow: highlight ? "0 6px 18px rgba(0,0,0,0.06)" : "none",
//         position: "relative",
//         overflow: "hidden",
//       }}
//     >
//       {/* Left: Rank + Name */}
//       <Box sx={{ display: "flex", alignItems: "center", gap: 2, zIndex: 1 }}>
//         <Box
//           sx={{
//             width: rank === 1 ? 55 : 44,
//             height: rank === 1 ? 55 : 44,
//             fontSize: rank === 1 ? 30 : 22,
//             color: fontColor,
//             borderRadius: "12px",
//             background: "#fff",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             fontWeight: 700,
//           }}
//         >
//           {rank}
//         </Box>
//         <Box>
//           <Typography
//             variant={`${rank === 1 ? "h5" : "h6"}`}
//             sx={{
//               fontWeight: rank === 1 ? 800 : 700,
//               color: rank > 3 ? "#fff" : "#666",
//               mb: 0.25,
//             }}
//           >
//             {name}
//           </Typography>
//           {title && (
//             <Typography
//               variant="body2"
//               sx={{ color: "#666", fontSize: "0.9rem" }}
//             >
//               {title}
//             </Typography>
//           )}
//         </Box>
//       </Box>

//       {/* Right: Score + Deduction - HORIZONTAL LAYOUT, VERTICALLY CENTERED */}
//       <Box
//         sx={{
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "flex-end",
//           gap: 0.75,
//           zIndex: 1,
//           minHeight: 44,
//           minWidth: 140,
//         }}
//       >
//         {/* Deduction Badge - RIGHT of score, same vertical level */}
//         {hasDeduction && (
//           <Box
//             sx={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: 0.25,
//               px: 0.8,
//               py: 0.4,
//               background: "rgba(244, 67, 54, 0.15)",
//               borderRadius: 1.25,
//               border: "1px solid rgba(244, 67, 54, 0.4)",
//               fontSize: "0.85rem",
//               fontWeight: 400,
//               boxShadow: "0 1px 6px rgba(244, 67, 54, 0.2)",
//               height: 26,
//               transform: "none",
//             }}
//           >
//             {/* Minus Sign */}
//             <Typography
//               component="span"
//               sx={{
//                 color: "#d32f2f",
//                 fontSize: rank === 1 ? "1.25rem" : "1rem",
//                 fontWeight: "700",
//                 lineHeight: 1,
//                 mr: 0.2,
//                 minWidth: 10,
//               }}
//             >
//               −
//             </Typography>

//             {/* Deduction Number */}
//             <Typography
//               component="span"
//               sx={{
//                 color: "#d32f2f",
//                 lineHeight: 1,
//                 fontSize: rank === 1 ? "1.45rem" : "1rem",
//                 fontWeight: 400,
//                 letterSpacing: "-0.01em",
//               }}
//             >
//               {deduction}
//             </Typography>
//           </Box>
//         )}

//         {/* Main Score - LEFT of deduction */}
//         <Typography
//           variant={`${rank === 1 ? "h4" : "h5"}`}
//           sx={{
//             fontStyle: "italic",
//             fontWeight: rank === 1 ? 700 : 800,
//             color: isNegativeScore ? "#d32f2f" : "#666",
//             lineHeight: 1.2,
//             whiteSpace: "nowrap",
//           }}
//         >
//           {score}
//         </Typography>
//       </Box>
//     </Box>
//   );
// }
