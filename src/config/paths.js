import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Backend-only storage — lives inside `server/` for separate deploy */
export const UPLOADS_ROOT = path.join(__dirname, '../../uploads');
export const LIBRARY_DIR = path.join(UPLOADS_ROOT, 'library');