// const express = require("express");
// const router = express.Router();
// const { connectToDatabase, sql } = require("../config/database");
// const moment = require("moment");

// /**
//  * Helper to determine cutoff ranges (11–25 and 26–10)
//  */
// function getCutoffRange(date = moment()) {
//   const day = date.date();
//   const year = date.year();
//   const month = date.month(); // 0-based

//   let start, end;

//   if (day >= 11 && day <= 25) {
//     // Current range is 11–25
//     start = moment([year, month, 11]);
//     end = moment([year, month, 25]);
//   } 
//   else if (day >= 26) {
//     // Current range is 26–10 (next month)
//     start = moment([year, month, 26]);
//     end = moment([year, month + 1, 10]);
//   } 
//   else {
//     // day <= 10 → We’re in the 26–10 range from last month
//     start = moment([year, month - 1, 26]);
//     end = moment([year, month, 10]);
//   }

//   return { start, end };
// }

// /**
//  * Helper to determine the *previous* cutoff range
//  */
// function getPreviousCutoffRange(date = moment()) {
//   const { start } = getCutoffRange(date);
//   // Subtract one day to move into previous cutoff
//   const previousDate = start.clone().subtract(1, "day");
//   return getCutoffRange(previousDate);
// }

// /**
//  * Default fallback: last 30 days
//  */
// function getLast30DaysRange() {
//   const end = moment();
//   const start = moment().subtract(30, "days");
//   return { start, end };
// }

// /**
//  * Fetch leaderboard data with optional date filters
//  */
// async function getData(queryParams = {}) {
//   try {
//     const pool = await connectToDatabase();
//     const request = pool.request();

//     // Compute date range
//     let startDate, endDate;

//     if (queryParams.startDate && queryParams.endDate) {
//       startDate = moment(queryParams.startDate, "YYYY-MM-DD", true);
//       endDate = moment(queryParams.endDate, "YYYY-MM-DD", true);
//     } 
//     else if (queryParams.cutoff === "current") {
//       const { start, end } = getCutoffRange();
//       startDate = start;
//       endDate = end;
//     } 
//     else if (queryParams.cutoff === "last") {
//       const { start, end } = getPreviousCutoffRange();
//       startDate = start;
//       endDate = end;
//     } 
//     else {
//       // Default = last 30 days
//       const { start, end } = getLast30DaysRange();
//       startDate = start;
//       endDate = end;
//     }

//     const category =
//       queryParams.category && ["feature", "quality"].includes(queryParams.category)
//         ? queryParams.category
//         : null;

//     let feature = [];
//     let quality = [];

//     // Dev query (feature)
//     if (!category || category === "feature") {
//       request.input("devStartDate", sql.Date, startDate.format("YYYY-MM-DD"));
//       request.input("devEndDate", sql.Date, endDate.format("YYYY-MM-DD"));
//       const devQuery = `
//         SELECT
//             t.UserId,
//             su.UserName,
//             SUM(t.Scale + subtrahend) AS score
//         FROM tblTasks AS t
//             INNER JOIN (
//                 SELECT tr.TaskId, SUM(tr.DevPoints) AS subtrahend 
//                 FROM tblTaskRemarks AS tr
//                 GROUP BY tr.TaskId
//             ) AS tr ON tr.TaskId = t.Id
//             INNER JOIN tblSecurityUsers AS su ON su.Id = t.UserId
//                 AND su.Active = 1
//                 AND su.DepartmentId = 2
//         WHERE (t.StartDate BETWEEN @devStartDate AND @devEndDate
//             OR t.EndDate BETWEEN @devStartDate AND @devEndDate)
//             AND t.TaskStatusId IN (4)
//         GROUP BY t.UserId, su.UserName
//         ORDER BY score DESC, t.UserId;
//       `;
//       const devResult = await request.query(devQuery);
//       feature = devResult.recordset.map((d, index) => ({
//         name: d.UserName,
//         score: d.score,
//         rank: index + 1,
//       }));
//     }

//     // QA query (quality)
//     if (!category || category === "quality") {
//       request.input("qaStartDate", sql.Date, startDate.format("YYYY-MM-DD"));
//       request.input("qaEndDate", sql.Date, endDate.format("YYYY-MM-DD"));
//       const qaQuery = `
//         SELECT
//             t.PrimaryQA,
//             su.UserName,
//             SUM(t.Scale + subtrahend) AS score
//         FROM tblTasks AS t
//             INNER JOIN (
//                 SELECT tr.TaskId, SUM(tr.QAPoints) AS subtrahend 
//                 FROM tblTaskRemarks AS tr
//                 GROUP BY tr.TaskId
//             ) AS tr ON tr.TaskId = t.Id
//             INNER JOIN tblSecurityUsers AS su ON su.Id = t.PrimaryQA
//                 AND su.Active = 1
//                 AND su.DepartmentId = 5
//         WHERE (t.QAStartDate BETWEEN @qaStartDate AND @qaEndDate
//             OR t.QAEndDate BETWEEN @qaStartDate AND @qaEndDate)
//             AND t.TaskStatusId IN (4)
//         GROUP BY t.PrimaryQA, su.UserName
//         ORDER BY score DESC, t.PrimaryQA;
//       `;
//       const qaResult = await request.query(qaQuery);
//       quality = qaResult.recordset.map((d, index) => ({
//         name: d.UserName,
//         score: d.score,
//         rank: index + 1,
//       }));
//     }

//     return { feature, quality, startDate: startDate.format("YYYY-MM-DD"), endDate: endDate.format("YYYY-MM-DD") };
//   } 
//   catch (err) {
//     console.error("Error fetching leaderboard data:", err);
//     throw err;
//   }
// }

// // Routes
// router.get("/", async (req, res) => {
//   try {
//     const data = await getData();
//     res.json(data);
//   } 
//   catch (err) {
//     console.error("Error fetching leaderboard:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });

// router.get("/filter", async (req, res) => {
//   const { startDate, endDate, category, cutoff } = req.query;

//   if (startDate && !moment(startDate, "YYYY-MM-DD", true).isValid()) {
//     return res.status(400).json({ error: "Invalid startDate format. Use YYYY-MM-DD." });
//   }

//   if (endDate && !moment(endDate, "YYYY-MM-DD", true).isValid()) {
//     return res.status(400).json({ error: "Invalid endDate format. Use YYYY-MM-DD." });
//   }

//   if (category && !["feature", "quality"].includes(category)) {
//     return res.status(400).json({ error: 'Invalid category. Use "feature" or "quality".' });
//   }
  
//   if (cutoff && !["current", "last"].includes(cutoff)) {
//     return res.status(400).json({ error: 'Invalid cutoff. Use "current" or "last".' });
//   }

//   try {
//     const data = await getData({ startDate, endDate, category, cutoff });
//     res.json(data);
//   } 
//   catch (err) {
//     console.error("Error fetching filtered leaderboard:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });

// router.post("/refresh", async (req, res) => {
//   try {
//     const data = await getData();
//     res.json(data);
//   } 
//   catch (err) {
//     console.error("Error refreshing leaderboard:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });

// module.exports = router;
