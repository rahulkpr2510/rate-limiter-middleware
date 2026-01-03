import { v4 as uuidv4 } from "uuid";

export const attachUserId = (req, res, next) => {
  let userId = req.cookies?.userId;
  if (!userId) {
    userId = uuidv4();
    res.cookie("userId", userId, { httpOnly: true });
  }
  req.userId = userId;
  next();
};
