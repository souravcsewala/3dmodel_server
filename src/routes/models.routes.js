import { Router } from 'express';
import { uploadModel as uploadMiddleware } from '../middleware/upload.js';
import { deleteUpload, listModels, uploadModel } from '../controllers/models.controller.js';

const router = Router();

router.post('/upload', (req, res, next) => {
  uploadMiddleware(req, res, (err) => {
    if (err) return next(err);
    uploadModel(req, res, next);
  });
});

router.get('/', listModels);

router.delete('/upload/:filename', deleteUpload);

export default router;