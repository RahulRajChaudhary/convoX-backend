import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

const config = {
  cloud_name: process.env.Cloud_Name as string,
  api_key: process.env.Api_Key ?? '',
  api_secret: process.env.Api_Secret ?? '',
};

cloudinary.config(config);

export default cloudinary;