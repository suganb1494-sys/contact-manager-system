import "dotenv/config";
export const env = {
  port: Number(process.env.PORT || 5000),
  mongoUri:
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/contact_manager",
  jwtSecret: process.env.JWT_SECRET || "development-only-change-this-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  maxFileSize: Number(process.env.MAX_FILE_SIZE_MB || 2) * 1024 * 1024,
  isProduction: process.env.NODE_ENV === "production",
};
if (env.isProduction && env.jwtSecret.startsWith("development"))
  throw new Error("Secure JWT_SECRET is required");
