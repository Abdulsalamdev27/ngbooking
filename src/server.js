import express from "express";
import "dotenv/config";

import bookingRoutes from "./routes/booking.route.js"
import refactorRoutes from "./routes/refactor.route.js"

const app = express();
app.use(express.json());

const PORT = process.env.PORT

app.use("/api/book", bookingRoutes)

//NO 1
app.use("/api/refactor", refactorRoutes)

app.use("/api",(req, res)=>{
    res.send(
        "Api running"
    )
    // console.log("Api running")
})

app.listen(PORT ,()=>{
    console.log(`Running on port: ${PORT}`)

})