import app from "./src/app.js";
import env from "./src/config/_env.config.js";
import connectDB from "./src/config/db.js";
import { startPostUploadWorker } from "./src/workers/post-upload.worker.js";

const PORT = env.port || 3000;

const startServer = async () => {
  await connectDB();
  const uploadWorker = startPostUploadWorker();
  await uploadWorker.waitUntilReady();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Server startup failed:", error);
  process.exit(1);
});
