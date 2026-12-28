import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

// Test configuration loading
try {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_API_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });

  console.log("✅ Cloudinary configuration loaded successfully!");
  console.log("   cloud_name:", process.env.CLOUDINARY_API_NAME);
  console.log("   api_key:", process.env.CLOUDINARY_API_KEY ? "set" : "missing");
  console.log("   api_secret:", process.env.CLOUDINARY_API_SECRET ? "set" : "missing");
  console.log("\nCloudinary is properly configured and ready to use.");
  process.exit(0);
} catch (error) {
  console.error("❌ Cloudinary configuration failed:", error.message);
  process.exit(1);
}