import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("MONGO_URI:", process.env.MONGODB_URI); // DEBUG

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Connected:  ${conn.connection.host}");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

export default connectDB;