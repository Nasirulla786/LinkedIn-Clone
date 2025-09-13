import mongoose from "mongoose";

let isConnected = false;

export const dbConnect = async () => {
  if (isConnected) {
    console.log("Already connected to DB");
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URL as string);
    isConnected = true;
    console.log("DB Connected Successfully");
  } catch (error) {
    console.error("DB Connection Failed:", error);
  }
};
