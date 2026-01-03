const RATE_LIMIT = process.env.RATE_LIMIT || 5;
const WINDOW = process.env.RATE_WINDOW_SEC || 60;

const limiter = new Map();

export const rateLimiter = (req, res, next) => {
  const userId = req.userId;
  if (!limiter.has(userId)) {
    limiter.set(userId, { count: 1, resetAt: Date.now() + WINDOW * 1000 });
    setHeaders(res, 1, Date.now() + WINDOW * 1000);
    return next();
  }

  const record = limiter.get(userId);

  if (Date.now() > record.resetAt) {
    limiter.set(userId, { count: 1, resetAt: Date.now() + WINDOW * 1000 });
    setHeaders(res, 1, Date.now() + WINDOW * 1000);
    return next();
  }

  if (record.count >= RATE_LIMIT) {
    setHeaders(res, record.count, record.resetAt);
    return res.status(429).json({
      error: "rate_limited",
      message:
        "You have exceeded the rate limit at the moment. Please try again later !!",
    });
  }

  record.count++;
  setHeaders(res, record.count, record.resetAt);
  next();
};

function setHeaders(res, count, resetAt) {
  res.setHeader("X-RateLimit-Limit", RATE_LIMIT);
  res.setHeader("X-RateLimit-Remaining", RATE_LIMIT - count);
  res.setHeader("X-RateLimit-Reset", Math.floor(resetAt - Date.now()) / 1000);
}
