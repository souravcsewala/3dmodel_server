import fs from 'fs';
import path from 'path';
import { UPLOADS_ROOT } from '../config/paths.js';

const MODEL_EXT = new Set(['.glb', '.gltf']);

export function getUploadsFromDisk() {
  if (!fs.existsSync(UPLOADS_ROOT)) return [];

  return fs
    .readdirSync(UPLOADS_ROOT, { withFileTypes: true })
    .filter((d) => d.isFile() && MODEL_EXT.has(path.extname(d.name).toLowerCase()))
    .map((d) => {
      const filePath = path.join(UPLOADS_ROOT, d.name);
      const stats = fs.statSync(filePath);
      return {
        id: d.name,
        source: 'upload',
        filename: d.name,
        originalName: d.name.replace(/^[0-9a-f-]{36}-/i, ''),
        name: d.name.replace(/^[0-9a-f-]{36}-/i, ''),
        category: 'upload',
        productType: 'custom',
        collection: 'Your Uploads',
        url: `/uploads/${d.name}`,
        size: stats.size,
        createdAt: stats.mtime,
      };
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}