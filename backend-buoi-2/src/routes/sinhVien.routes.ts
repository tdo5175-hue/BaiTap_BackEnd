import { Router } from 'express';
import {
  getDanhSachSinhVien,
  getSinhVienTheoMa,
  postSinhVien,
} from '../controllers/sinhVien.controller.js';

const router = Router();

router.get('/', getDanhSachSinhVien);
router.get('/:maSV', getSinhVienTheoMa);
router.post('/', postSinhVien);

export default router;
