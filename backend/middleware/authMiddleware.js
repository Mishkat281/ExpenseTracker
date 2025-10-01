import jwt from "jsonwebtoken";
import { Types } from "mongoose";

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    console.log("❌ No token provided");
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if decoded ID is a valid MongoDB ObjectId
    if (!Types.ObjectId.isValid(decoded.id)) {
      console.log("❌ Invalid user ID in token");
      return res.status(401).json({ message: "Unauthorized: Invalid User" });
    }

    // Attach user ID to request object
    req.user = { id: decoded.id };
    console.log("✅ authMiddleware passed, userId:", decoded.id);
    next();
  } catch (error) {
    console.log("❌ Token verification failed:", error.message);
    return res.status(401).json({ message: "Unauthorized" });
  }
};

export default authMiddleware;
