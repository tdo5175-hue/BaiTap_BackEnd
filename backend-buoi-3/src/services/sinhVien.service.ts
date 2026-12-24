import { UniqueConstraintError } from 'sequelize';
import type { ISinhVienDTO } from '../dtos/sinhVien.dto.js';
import { SinhVien } from '../models/SinhVien.js';
import { AppError } from '../utils/AppError.js';

const laBanGhi = (input: unknown): input is Record<string, unknown> => {
  return typeof input === 'object' && input !== null && !Array.isArray(input);
};

const layTruongBatBuoc = (
  input: Record<string, unknown>,
  field: keyof ISinhVienDTO,
  maxLength: number,
): string => {
  const value = input[field];
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new AppError(`Trường ${field} là bắt buộc và phải là chuỗi`, 400);
  }

  const normalized = value.trim();
  if (normalized.length > maxLength) {
    throw new AppError(`Trường ${field} không được vượt quá ${maxLength} ký tự`, 400);
  }
  return normalized;
};

const chuanHoaSinhVien = (input: unknown): ISinhVienDTO => {
  if (!laBanGhi(input)) {
    throw new AppError('Dữ liệu sinh viên không hợp lệ', 400);
  }

  return {
    maSV: layTruongBatBuoc(input, 'maSV', 5),
    hoTen: layTruongBatBuoc(input, 'hoTen', 150),
    email: layTruongBatBuoc(input, 'email', 254),
    maLop: layTruongBatBuoc(input, 'maLop', 50),
  };
};

const toDTO = (sinhVien: SinhVien): ISinhVienDTO => ({
  maSV: sinhVien.maSV,
  hoTen: sinhVien.hoTen,
  email: sinhVien.email,
  maLop: sinhVien.maLop,
});

export const layDanhSachSinhVien = async (): Promise<ISinhVienDTO[]> => {
  const danhSach = await SinhVien.findAll({ order: [['maSV', 'ASC']] });
  return danhSach.map(toDTO);
};

export const timSinhVienTheoMa = async (
  maSV: string,
): Promise<ISinhVienDTO | undefined> => {
  const sinhVien = await SinhVien.findByPk(maSV);
  return sinhVien ? toDTO(sinhVien) : undefined;
};

export const themSinhVien = async (input: unknown): Promise<ISinhVienDTO> => {
  const sinhVien = chuanHoaSinhVien(input);

  try {
    return toDTO(await SinhVien.create(sinhVien));
  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      throw new AppError('Mã sinh viên đã tồn tại', 409);
    }
    throw error;
  }
};
