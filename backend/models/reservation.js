import mongoose from "mongoose";
import validator from "validator";

const reservationSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
      minLength: [3, "First name must be at least 3 characters"],
      maxLength: [30, "First name cannot exceed 30 characters"],
      trim: true,
    },

    lastName: {
      type: String,
      required: [true, "Last name is required"],
      minLength: [3, "Last name must be at least 3 characters"],
      maxLength: [30, "Last name cannot exceed 30 characters"],
      trim: true,
    },

    date: {
      type: String,
      required: [true, "Date is required"],
    },

    time: {
      type: String,
      required: [true, "Time is required"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      validate: [validator.isEmail, "Please provide a valid email"],
      trim: true,
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      minLength: [10, "Phone number must be exactly 10 digits"],
      maxLength: [10, "Phone number must be exactly 10 digits"],
    },
  },
  {
    timestamps: true, // 🔥 adds createdAt & updatedAt automatically
  }
);

// ✅ DEFAULT EXPORT (IMPORTANT FIX)
const Reservation = mongoose.model("Reservation", reservationSchema);

export default Reservation;