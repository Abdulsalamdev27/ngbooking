import Room from "../models/Room.js";
import Booking from "../models/Bookings.js";

const bookRoom =  async (req, res) => {
    try{
        const {userId, roomId} = req.body;

        const room = await Room.findById(roomId);
        if (room.available === true) {
            const booking = new Booking({
            user: userId,
            room: roomId
            });
            await booking.save();
            room.available = false;
            await room.save();
            res.status(201).json({
                message: "Booking successful"
            })
        } else {
            res.status(404).json({
                message: "Room not available"
            })
        }

    }catch(error){
        console.log(error)
        res.status(500).json({
            message: "Internal server error "
        })
    }

};

export default bookRoom;