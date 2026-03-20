import Room from "../models/Room.js";
import Booking from "../models/Booking.js";

const getBookingsPerRoom = async (req, res) => {
  try {
    const rooms = await Room.find();

    const result = await Promise.all(
      rooms.map(async (room) => {
        const count = await Booking.countDocuments({ room: room._id });

        return {
          roomName: room.name,
          totalBookings: count,
        };
      })
    );

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};