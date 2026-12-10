import mongoose from 'mongoose';

const viewerSettingsSchema = new mongoose.Schema(
  {
    viewerId: { type: String, default: 'default', unique: true, index: true },
    backgroundColor: { type: String, default: '#1a1a2e' },
    wireframe: { type: Boolean, default: false },
    modelUrl: { type: String, default: null },
    materialColor: { type: String, default: '#c9b8a6' },
    lampIntensity: { type: Number, default: 1.2 },
  },
  { timestamps: true }
);

export const ViewerSettings = mongoose.model('ViewerSettings', viewerSettingsSchema);

export const DEFAULT_SETTINGS = {
  viewerId: 'default',
  backgroundColor: '#1a1a2e',
  wireframe: false,
  modelUrl: null,
  materialColor: '#c9b8a6',
  lampIntensity: 1.2,
};