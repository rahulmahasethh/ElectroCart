import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

import app from "./src/app.js";
import { initDb } from "./src/config/initDb.js";

const PORT = Number(process.env.PORT || 8000);

async function startServer() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`ElectroCart server listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(
      "Failed to start ElectroCart server:",
      error.message || error.code || error
    );
    process.exit(1);
  }
}

startServer();
