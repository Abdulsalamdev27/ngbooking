import express from "express";
import booking from "../controllers/booking.controller.js"

const router = express.Router();

router.get("/bookings", booking);


export default router