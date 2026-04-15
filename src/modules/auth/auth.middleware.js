import ApiError from "../../utils/api-error.js";
import { verifyAccessToken } from "../../utils/jwt.utils.js";
import pool from "../../config/db.js";

const authenticate = async (req, res, next) => {
  try {
    console.log("AUTH HEADER:", req.headers.authorization);
    let token;
    if (req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) throw ApiError.unauthorized("Not authenticated");

    const decoded = verifyAccessToken(token);

    // Lookup user in PostgreSQL instead of Mongoose
    const result = await pool.query(
      "SELECT id, name, email, role FROM users WHERE id = $1",
      [decoded.id]
    );

    if (result.rowCount === 0) throw ApiError.unauthorized("User not found");

    const user = result.rows[0];
    req.user = {
      id: user.id,
      role: user.role,
      name: user.name,
      email: user.email,
    };
    next();
  } catch (err) {
    next(err);
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(ApiError.unauthorized("Not authenticated"));
    }

    if (!roles.includes(req.user.role)) {
      return next(ApiError.forbidden("You are not authorized to access this resource"));
    }

    next();
  };
};

export { authenticate, authorize };