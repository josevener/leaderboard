require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const leaderboardRoutes = require('./routes/leaderboard');
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || "0.0.0.0";

const corsOptions = {
  origin: [
    "http://localhost:3000",
    "http://10.0.2.51:3000"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());

app.use('/api/leaderboard', leaderboardRoutes);

app.get("/api/test", (req, res) => res.send("API is running"));

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});