import express from "express";
import "dotenv/config";

import uploadRoutes from "./routes/upload.route.js"
import bookingRoutes from "./routes/booking.route.js"
import refactorRoutes from "./routes/refactor.route.js"

const app = express();
app.use(express.json());

const PORT = process.env.PORT

//NO 3
app.use("/api", uploadRoutes)

//NO 2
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