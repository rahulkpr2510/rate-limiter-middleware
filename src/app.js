import express from "express";
import cookieParser from "cookie-parser";
import { rateLimiter } from "./middleware/rate-limiter.js";
import { attachUserId } from "./utils/userId.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(attachUserId);
app.use(rateLimiter);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Rate Limiter Middleware !!",
    userId: req.userId,
  });
});

export default app;
