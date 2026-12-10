import multer from 'multer';

export function errorHandler(err, _req, res, _next) {
  console.error(err);
  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ success: false, message: 'File too large (max 50MB)' });
  }
  const message = err.message || 'Internal server error';
  const status = err.status || 500;
  res.status(status).json({ success: false, message });
}