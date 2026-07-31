import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  console.log("Authorization Header =>", req.headers.authorization);

  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access Denied",
      });
    }

    const token = authHeader.substring(7).trim();

    console.log("Token =>", token);
    console.log("JWT_SECRET =>", process.env.JWT_SECRET);
    console.log("TOKEN =>", token);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    console.log(error);

    return res.status(401).json({
      success: false,
      message: "Invalid Token",
    });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    next();
  };
};