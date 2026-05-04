import ErrorHandler from "../middlewares/error.js";
import Reservation from "../models/reservation.js"; // ✅ FIXED (default import)

const send_reservation = async (req, res, next) => {
  const { firstName, lastName, email, date, time, phone } = req.body;

  // ✅ Check required fields
  if (!firstName || !lastName || !email || !date || !time || !phone) {
    return next(new ErrorHandler("Please fill full reservation form!", 400));
  }

  try {
    // ✅ Create reservation
    await Reservation.create({
      firstName,
      lastName,
      email,
      date,
      time,
      phone,
    });

    // ✅ Success response
    res.status(201).json({
      success: true,
      message: "Reservation sent successfully!",
    });

  } catch (error) {

    // ✅ Handle validation errors (Mongoose)
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map(err => err.message);
      return next(new ErrorHandler(messages.join(", "), 400));
    }

    // ✅ Handle unknown errors
    return next(new ErrorHandler("Something went wrong!", 500));
  }
};

export default send_reservation;