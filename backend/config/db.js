import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');
    } catch (err) {
        const message = err.message || 'Error connecting to MongoDB';
        console.error(message);
        process.exit(1);
    }
};

export default connectDB;