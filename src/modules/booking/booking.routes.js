import { Router } from "express";
import controller from "./booking.controller.js";
import { authenticate } from "../auth/auth.middleware.js";

const router = Router();

// Public — anyone can browse movies and see seats
router.post("/movies/:id/book", authenticate, bookSeat);
router.get("/movies", controller.getMovies);
router.get("/movies/:id/seats", controller.getSeats);

// Protected — must be logged in to book
router.post(
  "/movies/:id/book",
  authenticate,
  bookSeat
);
export default router;
