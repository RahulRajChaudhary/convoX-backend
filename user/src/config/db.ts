import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const url = process.env.MONGO_URI;
        if (!url) {
            throw new Error('MONGO_URI is not defined');
        }
        const conn = await mongoose.connect(url, {
            dbName: "user-service",
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Failed to connect to Database: ${error}`);
        process.exit(1);
    }
};


export default connectDB;