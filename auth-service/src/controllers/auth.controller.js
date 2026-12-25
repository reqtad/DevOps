import jwt from "jsonwebtoken";

const { ADMIN_PASSWORD: adminPassword, JWT_SECRET: jwtSecret } = process.env;
if (!adminPassword || !jwtSecret) throw new Error("Missing ADMIN_PASSWORD or JWT_SECRET");

export function login(req, res) {
  const { password } = req.body || {};
  const expiresIn = process.env.JWT_EXPIRES_IN || "2h";

  if (password !== adminPassword) {
    return res.status(401).json({ message: "Sai mật khẩu quản trị" });
  }

  const token = jwt.sign({ role: "admin" }, jwtSecret, { expiresIn });
  res.json({ token, expiresIn });
}
