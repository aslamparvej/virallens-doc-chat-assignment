import { env } from "./config/env.js";
import { connectDatabase } from "./config/database.js";

import app from "./app.js";

const startServer = async () => {
  try {
    await connectDatabase();
    app.listen(env.PORT, () => {
      console.log(`ViralLens API running at http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
