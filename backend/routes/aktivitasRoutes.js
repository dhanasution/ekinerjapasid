import express from 'express';
import {
  store,
  update,
  remove,
  getAll,
  detail,
  cekAbsen
} from '../controllers/aktivitasController.js';

import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/cek-absen', verifyToken, cekAbsen);

router.get('/', verifyToken, getAll);

router.get('/:id', verifyToken, detail);
router.post('/', verifyToken, store);
router.put('/:id', verifyToken, update);
router.delete('/:id', verifyToken, remove);

export default router;

