import "dotenv/config";
import app from "./app.js";

const PORT = Number(process.env.PORT || 3000);

app.listen(PORT, () => {
  console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 Rate Limiter Service Online
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PORT        : ${PORT}
ENV         : ${process.env.NODE_ENV || "development"}
RATE LIMIT  : ${process.env.RATE_LIMIT || 5} req / ${
    process.env.RATE_WINDOW_SEC || 60
  }s
TIME        : ${new Date().toISOString()}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`);
});
