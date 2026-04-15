import pool from "../../config/db.js";
import ApiError from "../../utils/api-error.js";

/**
 * Get all movies
 */
const getMovies = async () => {
  const result = await pool.query(
    "SELECT id, title, genre, duration, language, release_date FROM movies ORDER BY id"
  );
  return result.rows;
};

/**
 * Get all seats for a specific movie
 */
const getSeats = async (movieId) => {
  // Verify movie exists
  const movie = await pool.query("SELECT id FROM movies WHERE id = $1", [movieId]);
  if (movie.rowCount === 0) throw ApiError.notFound("Movie not found");

  const result = await pool.query(
    `SELECT s.id, s.seat_number, s.is_booked,
            u.name AS booked_by_name
     FROM seats s
     LEFT JOIN users u ON s.booked_by = u.id
     WHERE s.movie_id = $1
     ORDER BY s.seat_number`,
    [movieId]
  );
  return result.rows;
};

/**
 * Book a seat — uses transaction + SELECT ... FOR UPDATE (same pattern as index.mjs)
 */
const bookSeat = async (userId, movieId, seatId) => {
  const conn = await pool.connect(); // pick a connection from the pool

  try {
    // BEGIN transaction
    await conn.query("BEGIN");

    // Lock the seat row — prevent double booking (same as index.mjs pattern)
    const sql =
      "SELECT * FROM seats WHERE id = $1 AND movie_id = $2 AND is_booked = false FOR UPDATE";
    const result = await conn.query(sql, [seatId, movieId]);

    if (result.rowCount === 0) {
      await conn.query("ROLLBACK");
      throw ApiError.conflict("Seat is already booked or does not exist");
    }

    // Update seat as booked
    await conn.query(
      "UPDATE seats SET is_booked = true, booked_by = $1 WHERE id = $2",
      [userId, seatId]
    );

    // Insert booking record
    await conn.query(
      "INSERT INTO bookings (user_id, movie_id, seat_id) VALUES ($1, $2, $3)",
      [userId, movieId, seatId]
    );

    // COMMIT transaction
    await conn.query("COMMIT");

    return { message: "Seat booked successfully", seatId, movieId };
  } catch (err) {
     throw err;
  } finally {
    conn.release(); // release connection back to pool
  }
};

export default { getMovies, getSeats, bookSeat };
