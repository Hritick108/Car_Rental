import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.json({ success: false, message: "not Authorised " });

  try {
    const userId = jwt.decode(token, process.env.JWT_SECRET);
    if (!userId)
      res.json({ success: false, message: "usnot Authorised." });
    req.user = await User.findById(userId).select("-password");
    next();
  } catch (e) {
    console.log(`not Authorised ${e.message}`);
    res.json({ message: `not Authorised ${e.message}` });
  }
};
