
import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";

const app = express();
const PORT = 5001;

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const packagedFrontend = path.resolve(__dirname, "../frontend-dist");
const developmentFrontend = path.resolve(__dirname, "../frontend/dist");

const frontendDir = existsSync(path.join(packagedFrontend, "index.html"))
  ? packagedFrontend
  : developmentFrontend;

const indexFile = path.join(frontendDir, "index.html");

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5001",
      "http://127.0.0.1:5001",
    ],
  })
);

app.get("/metrics", async (req, res) => {
  try {
    const response = await fetch("http://127.0.0.1:5000/metrics");

    if (!response.ok) {
      return res.status(503).json({
        success: false,
        message: `Python service returned ${response.status}`,
      });
    }

    return res.json({
      success: true,
      data: await response.json(),
    });
  } catch (error) {
    console.error("Metrics error:", error.message);

    return res.status(503).json({
      success: false,
      message: "Python service unavailable",
    });
  }
});

app.use(express.static(frontendDir));

app.get("/{*path}", (req, res) => {
  if (!existsSync(indexFile)) {
    return res.status(503).send("Frontend build not found.");
  }

  return res.sendFile(indexFile);
});

app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).send("Internal server error");
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`SysPulse: http://127.0.0.1:${PORT}`);
  console.log(`Frontend: ${frontendDir}`);
});
