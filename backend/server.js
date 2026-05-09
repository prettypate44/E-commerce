import dotenv from "dotenv";
dotenv.config({ path: "./backend/.env" });



import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

console.log("ENV TEST:", process.env.MONGODB_URI);

import fs from "fs";

console.log("ENV FILE EXISTS:", fs.existsSync("./backend/.env"));
console.log("RAW ENV:", process.env);
console.log("MONGODB_URI:", process.env.MONGODB_URI);


import userRoutes from "./routes/userRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
connectDB();