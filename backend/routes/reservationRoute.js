import express from "express";
import send_reservation from "../controller/reservation.js";
import Reservation from "../models/reservation.js";

const router = express.Router();

// CREATE reservation
router.post("/send", send_reservation);

// GET all reservations
router.get("/all", async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.status(200).json({
      success: true,
      reservations,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching reservations",
    });
  }
});

export default router;