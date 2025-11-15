import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/coludinary.js";
import adminRouter from "./routes/adminRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import userRouter from "./routes/userRoute.js";

//app config
const app = express();
const port = process.env.PORT || 4000;

//middleware
app.use(express.json());
app.use(cors());

//api endpoint
app.use("/api/admin", adminRouter);
app.use("/api/doctors", doctorRouter);
app.use("/api/user", userRouter);

app.get("/", (req, res) => {
  res.send("Appointment Booking System Api ");
});

app.listen(port, () => {
  console.log(`Server is Running on Port ${port}\t http://localhost:${port}/`);
  connectDB();
  connectCloudinary();
});
