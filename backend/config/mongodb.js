import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const con = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Database Connected Successfully ${con.connection.host}`);
  } catch (err) {
    console.log(err.message);
  }
};

export default connectDB;
