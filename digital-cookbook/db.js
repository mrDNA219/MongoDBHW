import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
const connectionString = process.env.MONGO_URI;


async function connectDB() {
    try {
    const connected = await mongoose.connect(connectionString);
    if(connected){
        console.log(`Successfully connected to MongoDB at ${connected.connection.host}`);
    } else {
        console.log("Error connecting to MongoDB");
    }
    } catch (error){
        console.error(error);
    }
}

export { connectDB };