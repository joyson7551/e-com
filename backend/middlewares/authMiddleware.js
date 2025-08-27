import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    return res.json({
      success: false,
      message: "Authorization token is not provided, authMiddleware file",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    console.log(req.user, "<--authMiddleware, req.user value");

    next();
  } catch (error) {
    console.error("Invalide or expired token", error.message);
    return res.json({
      success: false,
      message: "Invalid or expired token, from authMiddleware file",
    });
  }
};


export default authMiddleware