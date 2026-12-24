import type { Request, Response } from 'express';
import {
  layDanhSachSinhVien,
  themSinhVien,
  timSinhVienTheoMa,
} from '../services/sinhVien.service.js';
import { AppError } from '../utils/AppError.js';

export const getDanhSachSinhVien = (_req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    message: 'Lấy danh sách sinh viên thành công',
    data: layDanhSachSinhVien(),
  });
};

export const getSinhVienTheoMa = (
  req: Request<{ maSV: string }>,
  res: Response,
): void => {
  const sinhVien = timSinhVienTheoMa(req.params.maSV);

  if (!sinhVien) {
    throw new AppError('Không tìm thấy sinh viên', 404);
  }

  res.status(200).json({
    success: true,
    message: 'Lấy thông tin sinh viên thành công',
    data: sinhVien,
  });
};

export const postSinhVien = (
  req: Request<Record<string, never>, unknown, unknown>,
  res: Response,
): void => {
  const sinhVien = themSinhVien(req.body);

  res.status(201).json({
    success: true,
    message: 'Thêm sinh viên thành công',
    data: sinhVien,
  });
};
