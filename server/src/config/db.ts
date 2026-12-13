import mongoose from "mongoose";
import { config } from "./env.js";

const connectDB=  async (): Promise<void>=>{
    
try {
    await mongoose.connect(config.MONGO_URI)
    console.log("mongodb connect successfully",config.MONGO_URI)
    
} catch (error) {
    console.error("faild to connect mongodb",error)
throw error;
}
}
export default connectDB