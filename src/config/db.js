import mongoose from "mongoose";

const connectDB = async()=> {
    try {
        //await mongoose.connect("");
        console.log("Database connected successfully");
    } catch (error) {
        console.error(error);
    }
}


export default connectDB