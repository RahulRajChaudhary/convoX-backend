
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { createClient } from 'redis';
import userRoutes from './routes/user.js';
import { connectRabbitMQ } from './config/rabbitmq.js';
import cors from 'cors'
dotenv.config();
connectDB()
connectRabbitMQ()
const redisOptions = process.env.REDIS_URI ? { url: process.env.REDIS_URI } : undefined;

export const redisClient = createClient(redisOptions);

redisClient.connect().then(() => {
    console.log('Connected to Redis');
}).catch((err) => {
    console.error('Redis connection error:', err);
    process.exit(1);
});

const app = express();
app.use(express.json());
app.use(cors())



app.use("/api/v1", userRoutes);
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`User service is running on port ${PORT}`);
});