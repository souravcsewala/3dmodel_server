import { ViewerSettings, DEFAULT_SETTINGS } from '../models/ViewerSettings.js';
import { dbReady } from '../config/db.js';

export async function getSettings(req, res) {
  const viewerId = req.query.viewerId || 'default';
  if (!dbReady()) {
    return res.json({
      success: true,
      data: { ...DEFAULT_SETTINGS, viewerId },
      warning: 'Database unavailable — using defaults',
    });
  }
  const doc = await ViewerSettings.findOne({ viewerId }).lean();
  res.json({
    success: true,
    data: doc || { ...DEFAULT_SETTINGS, viewerId },
  });
}

export async function saveSettings(req, res) {
  const viewerId = req.body.viewerId || 'default';
  const { backgroundColor, wireframe, modelUrl, materialColor, lampIntensity } = req.body;

  if (!dbReady()) {
    return res.json({
      success: true,
      data: {
        ...DEFAULT_SETTINGS,
        viewerId,
        ...req.body,
        wireframe: Boolean(req.body.wireframe),
      },
      warning: 'Database unavailable — settings kept in browser only',
    });
  }

  const update = {};
  if (backgroundColor !== undefined) update.backgroundColor = backgroundColor;
  if (wireframe !== undefined) update.wireframe = Boolean(wireframe);
  if (modelUrl !== undefined) update.modelUrl = modelUrl;
  if (materialColor !== undefined) update.materialColor = materialColor;
  if (lampIntensity !== undefined) update.lampIntensity = Number(lampIntensity);

  const doc = await ViewerSettings.findOneAndUpdate(
    { viewerId },
    { $set: update, $setOnInsert: { viewerId } },
    { new: true, upsert: true }
  ).lean();

  res.json({ success: true, data: doc });
}