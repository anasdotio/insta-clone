import app from "./src/app.js";
import env from "./src/config/_env.config.js";
import connectDB from "./src/config/db.js";

const PORT = env.port || 3000;

const startServer = () => {
  connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
