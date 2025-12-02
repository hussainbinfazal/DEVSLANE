import mongoose from 'mongoose';
import sampleModel from '../model/sampleModel';

export const sampleController = async (req, res) => {
    try {
        await connectDB();
        const body = req.body()
        const existingSample = await Sample.find({ email: body.email });
        if (!existingSample) return response.json({ status: 404, message: "Sample not found" });
        const newSample = new Sample({
            name: body.name,
            email: body.email,
            password: body.password,
        });
        const savedSample = await newSample.save();
        return response.json({ status: 200, data: savedSample });
    } catch (error) {
        const message = error.message;
        return response.json({ status: 500, message: message });
    }
}