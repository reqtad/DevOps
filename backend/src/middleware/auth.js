import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET;
if (!secret) throw new Error("Missing JWT_SECRET");

export function requireAdmin(req, res, next) {
  const header = req.header("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Yêu cầu quyền quản trị" });
  }

  try {
    // Token được cấp bởi auth-service; backend chỉ xác thực bằng chung JWT_SECRET,
    // không gọi lại auth-service cho mỗi request.
    req.admin = jwt.verify(token, secret, { algorithms: ["HS256"] });
    if (req.admin.role !== "admin") {
      return res.status(403).json({ message: "Yêu cầu quyền quản trị" });
    }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token không hợp lệ hoặc đã hết hạn" });
  }
}
