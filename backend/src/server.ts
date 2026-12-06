
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import prisma from "./config/prisma";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.get("/api/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      success: true,
      message: "WorkSphere API and PostgreSQL are connected!",
    });
  } catch {
    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

export default app;

if (require.main === module) {
  const server = app.listen(Number(PORT), "127.0.0.1", () => {
    console.log(`WorkSphere API running at http://127.0.0.1:${PORT}`);
  });

  server.on("error", (error) => {
    console.error("Server startup error:", error);
  });
}
