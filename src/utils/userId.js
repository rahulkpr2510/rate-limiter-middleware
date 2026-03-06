import "dotenv/config";
import { v4 as uuidv4 } from "uuid";
import process from "process";
import console from "console";

export const attachUserId = (req, res, next) => {
  let userId = req.cookies?.userId;

  if (!userId) {
    userId = uuidv4();

    res.cookie("userId", userId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 24 * 365,
    });

    console.log(`🆕 [IDENTITY] New user issued → ${userId}`);
  }

  req.userId = userId;
  next();
};