import express from 'express';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import sampleRoutes from './routes/sampleRoutes.js';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors(
    {
        credentials: true,
        origin: `process.env.${FRONTEND_URL}`,
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],

    }
))
app.use(express.json());
app.use(cookieParser());
connectDB();
const PORT = process.env.PORT || 3001
app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/api/devs', sampleRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});