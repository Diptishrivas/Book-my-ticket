import bookingService from "./booking.service.js";
import ApiResponse from "../../utils/api-response.js";

const getMovies = async (req, res, next) => {
  try {
    const movies = await bookingService.getMovies();
    ApiResponse.ok(res, "Movies fetched successfully", movies);
  } catch (err) {
    next(err);
  }
};

const getSeats = async (req, res, next) => {
  try {
    const seats = await bookingService.getSeats(req.params.id);
    ApiResponse.ok(res, "Seats fetched successfully", seats);
  } catch (err) {
    next(err);
  }
};

const bookSeat = async (req, res, next) => {
  try {
  console.log("BOOK API HIT 🔥"); // 👈 ADD T

    console.log("BODY:", req.body); // 👈 ADD THIS
    console.log("USER:", req.user); // 👈 ADD THIS
    const { seatId } = req.body;
    const movieId = req.params.id;
    const userId = req.user.id;

    const booking = await bookingService.bookSeat(userId, movieId, seatId);
    ApiResponse.ok(res, "Seat booked successfully", booking);
  } catch (err) {
    next(err);
  }
};

export default { getMovies, getSeats, bookSeat };
