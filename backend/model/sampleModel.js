import mongoose, { Schema } from 'mongoose';

const sampleSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
});

const Sample = mongoose.model('sample', sampleSchema);

export default sampleModel;