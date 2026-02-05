import dotenv from "dotenv";

dotenv.config();

export const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
export const Homepage_URL = process.env.Homepage_URL || "http://localhost:3000";
if (!BASE_URL) {
    throw new Error("BASE_URL is not defined");
}
