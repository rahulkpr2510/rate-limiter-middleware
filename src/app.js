import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import { rateLimiter } from "./middleware/rate-limiter.js";
import { attachUserId } from "./utils/userId.js";

const app = express();

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.use(attachUserId);
app.use(rateLimiter);

app.get("/", (req, res) => {
  res.json({
    service: "rate-limiter",
    status: "online",
    userId: req.userId,
    rateLimit: res.locals.rateLimit,
    timestamp: new Date().toISOString(),
  });
});

export default app;
