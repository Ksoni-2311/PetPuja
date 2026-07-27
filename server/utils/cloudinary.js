import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "drnie4sny",
  api_key: process.env.CLOUDINARY_API_KEY || "581685792464879",
  api_secret: process.env.CLOUDINARY_API_SECRET || "V2qonPMG4DsPq6CxODrMnJVqqaU",
});
console.log("cloudinary name",process.env.CLOUDINARY_CLOUD_NAME);


export default cloudinary;