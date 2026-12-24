import type { NextFunction, Request, Response } from 'express';
import {
  layDanhSachSinhVien,
  themSinhVien,
  timSinhVienTheoMa,
} from '../services/sinhVien.service.js';
import { AppError } from '../utils/AppError.js';

export const getDanhSachSinhVien = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    res.status(200).json({
      success: true,
      message: 'Lấy danh sách sinh viên thành công',
      data: await layDanhSachSinhVien(),
    });
  } catch (error) {
    next(error);
  }
};

export const getSinhVienTheoMa = async (
  req: Request<{ maSV: string }>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const sinhVien = await timSinhVienTheoMa(req.params.maSV);

    if (!sinhVien) {
      throw new AppError('Không tìm thấy sinh viên', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Lấy thông tin sinh viên thành công',
      data: sinhVien,
    });
  } catch (error) {
    next(error);
  }
};

export const postSinhVien = async (
  req: Request<Record<string, never>, unknown, unknown>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const sinhVien = await themSinhVien(req.body);

    res.status(201).json({
      success: true,
      message: 'Thêm sinh viên thành công',
      data: sinhVien,
    });
  } catch (error) {
    next(error);
  }
};
