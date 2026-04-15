import bcrypt from "bcryptjs";
import pool from "../../config/db.js";
import ApiError from "../../utils/api-error.js";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt.utils.js";

const register = async ({ name, email, password, role }) => {
  // Check if email already exists
  const existing = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
  if (existing.rowCount > 0) {
    throw ApiError.conflict("Email already exists");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Insert user into PostgreSQL
  const result = await pool.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, created_at`,
    [name, email, hashedPassword, role || "user"]
  );

  return result.rows[0];
};

const login = async ({ email, password }) => {
  // Find user by email (include password for comparison)
  const result = await pool.query(
    "SELECT id, name, email, password, role FROM users WHERE email = $1",
    [email]
  );

  if (result.rowCount === 0) {
    throw ApiError.unauthorized("Invalid email or password");
  }

  const user = result.rows[0];

  // Compare password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw ApiError.unauthorized("Invalid email or password");
  }

  // Generate tokens
  const accessToken = generateAccessToken({ id: user.id, role: user.role });
  const refreshToken = generateRefreshToken({ id: user.id });

  // Store refresh token in DB
  await pool.query("UPDATE users SET refresh_token = $1 WHERE id = $2", [
    refreshToken,
    user.id,
  ]);

  // Remove password from response
  const { password: _, ...userObj } = user;

  return { user: userObj, accessToken, refreshToken };
};

const refresh = async (token) => {
  if (!token) throw ApiError.unauthorized("Refresh token is required");

  const decoded = verifyRefreshToken(token);

  const result = await pool.query(
    "SELECT id, role, refresh_token FROM users WHERE id = $1",
    [decoded.id]
  );

  if (result.rowCount === 0) throw ApiError.unauthorized("User not found");

  const user = result.rows[0];
  if (user.refresh_token !== token) {
    throw ApiError.unauthorized("Invalid refresh token");
  }

  const accessToken = generateAccessToken({ id: user.id, role: user.role });
  return { accessToken };
};

const logout = async (userId) => {
  await pool.query("UPDATE users SET refresh_token = NULL WHERE id = $1", [userId]);
};

const getMe = async (userId) => {
  const result = await pool.query(
    "SELECT id, name, email, role, created_at FROM users WHERE id = $1",
    [userId]
  );

  if (result.rowCount === 0) throw ApiError.notFound("User not found");
  return result.rows[0];
};

export default { register, login, refresh, logout, getMe };