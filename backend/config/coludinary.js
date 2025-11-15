import { v2 as cloudnary } from "cloudinary";

const connectCloudinary = async () => {
  cloudnary.config({
    cloud_name: process.env.COLUDINARY_NAME,
    api_key: process.env.COLUDINARY_API_KEY,
    api_secret: process.env.COLUDINARY_SECRET_KEY,
  });
};

export default connectCloudinary;
