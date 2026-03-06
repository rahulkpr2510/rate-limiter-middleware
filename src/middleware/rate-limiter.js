import "dotenv/config";
import process from 'process';
import console from 'console';

const RATE_LIMIT = Number(process.env.RATE_LIMIT || 5);
const WINDOW = Number(process.env.RATE_WINDOW_SEC || 60) * 1000;

const limiter = new Map();

export const rateLimiter = (req, res, next) => {
  const userId = req.userId;
  const now = Date.now();

  if (!limiter.has(userId)) {
    createFreshWindow(userId, now);
    attachHeaders(res, 1, now + WINDOW);
    attachResponseMeta(res, 1, now + WINDOW);
    logAccess(userId, 1, false);
    return next();
  }

  const record = limiter.get(userId);

  if (now > record.resetAt) {
    createFreshWindow(userId, now);
    attachHeaders(res, 1, now + WINDOW);
    attachResponseMeta(res, 1, now + WINDOW);
    logReset(userId);
    return next();
  }

  if (record.count >= RATE_LIMIT) {
    attachHeaders(res, record.count, record.resetAt);
    logBlocked(userId, record.count, record.resetAt);

    return res.status(429).json({
      status: 429,
      error: "RATE_LIMIT_EXCEEDED",
      message: "Request limit exceeded. Please retry after the reset time.",
      meta: {
        requestsMade: record.count,
        requestLimit: RATE_LIMIT,
        retryAfter: new Date(record.resetAt).toISOString(),
        retryAfterSeconds: Math.ceil((record.resetAt - now) / 1000),
      },
    });
  }

  record.count++;
  attachHeaders(res, record.count, record.resetAt);
  attachResponseMeta(res, record.count, record.resetAt);
  logAccess(userId, record.count, false);
  next();
};

function createFreshWindow(userId, now) {
  limiter.set(userId, {
    count: 1,
    resetAt: now + WINDOW,
  });
}

function attachHeaders(res, count, resetAt) {
  res.setHeader("X-RateLimit-Limit", RATE_LIMIT);
  res.setHeader("X-RateLimit-Remaining", Math.max(RATE_LIMIT - count, 0));
  res.setHeader("X-RateLimit-Reset", Math.ceil((resetAt - Date.now()) / 1000));
  res.setHeader("Retry-After", Math.ceil((resetAt - Date.now()) / 1000));
}

function attachResponseMeta(res, count, resetAt) {
  res.locals.rateLimit = {
    requestsMade: count,
    requestLimit: RATE_LIMIT,
    remaining: Math.max(RATE_LIMIT - count, 0),
    resetAt: new Date(resetAt).toISOString(),
    retryAfterSeconds: Math.ceil((resetAt - Date.now()) / 1000),
  };
}

function logAccess(userId, count, blocked) {
  console.log(
    `⚡ [RATE] ${userId} → ${count}/${RATE_LIMIT} requests | Window active`
  );
}

function logBlocked(userId, count, resetAt) {
  console.warn(
    `⛔ [RATE BLOCKED] ${userId} → ${count}/${RATE_LIMIT} | Retry at ${new Date(
      resetAt
    ).toISOString()}`
  );
}

function logReset(userId) {
  console.log(`🔁 [RATE RESET] ${userId} → New window opened`);
}