import express from "express";
import bookRoom from "../controllers/refactor.controller.js";

const router = express.Router();

router.post("/book-room", bookRoom);

export default router;
