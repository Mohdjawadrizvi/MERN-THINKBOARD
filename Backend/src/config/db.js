import mongoose from "mongoose";

export const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.Mongo_URL);
        console.log("MongoDB connected Successfully!")
    } catch (error) {
        console.log("Error connecting to MongoDB",error)
        process.exit(1);
    }
}


