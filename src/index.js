import "dotenv/config";
import createApp from "./app.js";
import connectDB from "./db/db.js";
import logger from "./lib/logger.js";

const port = process.env.PORT || 8080;

const startServer = async () => {
  try {
    await connectDB();
    const app = createApp();
    app.listen(port, () => {
      logger.info(`Server running on http://localhost:${port}`);
    });
  } catch (error) {
    logger.error({ err: error }, "Failed to start server");
    process.exit(1);
  }
};

startServer();
