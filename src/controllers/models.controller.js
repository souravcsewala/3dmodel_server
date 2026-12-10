import fs from 'fs';
import path from 'path';
import { UploadedModel } from '../models/UploadedModel.js';
import { dbReady } from '../config/db.js';
import { UPLOADS_ROOT } from '../config/paths.js';
import { getLibraryModels } from '../services/libraryModels.js';
import { getUploadsFromDisk } from '../services/uploadedModels.js';

function resolveUploadFile(filename) {
  if (!filename || /[\\/]|\.\./.test(filename)) return null;
  const resolved = path.resolve(path.join(UPLOADS_ROOT, filename));
  if (!resolved.startsWith(path.resolve(UPLOADS_ROOT))) return null;
  return resolved;
}

function uploadMeta(file, extra = {}) {
  const originalName = file.originalname;
  return {
    filename: file.filename,
    originalName,
    name: originalName,
    category: 'upload',
    productType: 'custom',
    collection: 'Your Uploads',
    features: ['User upload', 'Dynamic URL', 'Saved on server'],
    url: `/uploads/${file.filename}`,
    size: file.size,
    mimeType: file.mimetype,
    ...extra,
  };
}

function mergeUploadLists(...lists) {
  const byUrl = new Map();
  for (const list of lists) {
    for (const item of list) {
      byUrl.set(item.url, item);
    }
  }
  return [...byUrl.values()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function uploadModel(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const base = uploadMeta(req.file);
    let id = base.filename;
    let createdAt = new Date();

    if (dbReady()) {
      const doc = await UploadedModel.create({
        filename: base.filename,
        originalName: base.originalName,
        url: base.url,
        size: base.size,
        mimeType: base.mimeType,
      });
      id = doc._id;
      createdAt = doc.createdAt;
    }

    res.status(201).json({
      success: true,
      data: {
        id,
        source: 'upload',
        ...base,
        createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function deleteUpload(req, res, next) {
  try {
    const { filename } = req.params;
    const filePath = resolveUploadFile(filename);
    if (!filePath) {
      return res.status(400).json({ success: false, message: 'Invalid filename' });
    }

    let fileRemoved = false;
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      fileRemoved = true;
    }

    let dbRemoved = 0;
    if (dbReady()) {
      const result = await UploadedModel.deleteOne({
        $or: [{ filename }, { url: `/uploads/${filename}` }],
      });
      dbRemoved = result.deletedCount;
    }

    if (!fileRemoved && dbRemoved === 0) {
      return res.status(404).json({ success: false, message: 'Upload not found' });
    }

    res.json({
      success: true,
      data: {
        filename,
        url: `/uploads/${filename}`,
        fileRemoved,
        dbRemoved: dbRemoved > 0,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function listModels(_req, res, next) {
  try {
    const library = getLibraryModels();
    const diskUploads = getUploadsFromDisk();

    let dbUploads = [];
    if (dbReady()) {
      const docs = await UploadedModel.find().sort({ createdAt: -1 }).limit(50).lean();
      dbUploads = docs.map((d) => ({
        id: String(d._id),
        source: 'upload',
        filename: d.filename,
        originalName: d.originalName,
        name: d.originalName,
        category: 'upload',
        productType: 'custom',
        collection: 'Your Uploads',
        features: ['User upload', 'Dynamic URL', 'Saved in MongoDB'],
        url: d.url,
        size: d.size,
        createdAt: d.createdAt,
      }));
    }

    const uploads = mergeUploadLists(dbUploads, diskUploads);

    res.json({
      success: true,
      data: [...uploads, ...library],
      meta: {
        libraryCount: library.length,
        uploadCount: uploads.length,
        uploadsRoot: UPLOADS_ROOT,
      },
    });
  } catch (err) {
    next(err);
  }
}