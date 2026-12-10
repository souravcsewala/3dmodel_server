import fs from 'fs';
import path from 'path';
import { LIBRARY_DIR } from '../config/paths.js';

function readManifest() {
  const manifestPath = path.join(LIBRARY_DIR, 'manifest.json');
  if (!fs.existsSync(manifestPath)) return [];
  try {
    const raw = fs.readFileSync(manifestPath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function getLibraryModels() {
  const entries = readManifest();
  return entries
    .filter((entry) => fs.existsSync(path.join(LIBRARY_DIR, entry.filename)))
    .map((entry) => {
      const filePath = path.join(LIBRARY_DIR, entry.filename);
      const stats = fs.statSync(filePath);
      return {
        id: entry.id,
        source: 'library',
        filename: entry.filename,
        originalName: entry.name,
        name: entry.name,
        collection: entry.collection,
        productType: entry.productType,
        category: entry.category,
        features: entry.features || [],
        dimensionsMeters: entry.dimensionsMeters || null,
        url: `/models/library/${entry.filename}`,
        size: stats.size,
        license: entry.license,
        attribution: entry.source,
        createdAt: stats.mtime,
      };
    });
}