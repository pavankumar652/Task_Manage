import mongoose from "mongoose";

export const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.atlas_URI);
    console.log("Database Connected Successfully");
  } catch (error) {
    console.log("Error while connecting to database:", error);
    process.exit(1);
  }
};