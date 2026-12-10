import mongoose from 'mongoose';

const uploadedModelSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true },
    originalName: { type: String, required: true },
    url: { type: String, required: true },
    size: { type: Number, required: true },
    mimeType: { type: String },
  },
  { timestamps: true }
);

export const UploadedModel = mongoose.model('UploadedModel', uploadedModelSchema);