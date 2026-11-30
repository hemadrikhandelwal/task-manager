import mongoose from 'mongoose';

import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);


async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log(" DB connected successfully")

    }
    catch (err) {
        console.error("Error in connection", err.message);
        process.exit(1)
    }



}

export default connectDB;