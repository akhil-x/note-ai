
require("dotenv").config();

const app = require("./app");
const connectDatabase = require("./config/database");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB before starting the server
    await connectDatabase();

    // Start Express server
    app.listen(PORT, () => {
      console.log("-----------------------------------");
      console.log("       NOTE AI BACKEND API");
      console.log("-----------------------------------");
      console.log(`Environment: ${process.env.NODE_ENV}`);
      console.log(`Port: ${PORT}`);
      console.log(`API: http://localhost:${PORT}/api/v1`);
      console.log(
        `Health: http://localhost:${PORT}/api/v1/health`
      );
      console.log("-----------------------------------");
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
