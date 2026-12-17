
const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

router.get("/", (req, res) => {
  const databaseState =
    mongoose.connection.readyState === 1
      ? "connected"
      : "disconnected";

  res.status(200).json({
    success: true,
    message: "Note AI API is running.",
    data: {
      status: "healthy",
      database: databaseState,
      timestamp: new Date().toISOString(),
    },
  });
});

module.exports = router;
