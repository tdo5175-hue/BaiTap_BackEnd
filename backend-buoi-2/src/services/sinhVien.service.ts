import type { ISinhVienDTO } from '../dtos/sinhVien.dto.js';
import { AppError } from '../utils/AppError.js';

const danhSachSinhVien: ISinhVienDTO[] = [
  {
    maSV: 'SV001',
    hoTen: 'Minh Nhật',
    email: 'minhnhat@example.com',
    maLop: '25CT114',
  },
  {
    maSV: 'SV002',
    hoTen: 'Trần Thị Bình',
    email: 'binhtt@example.com',
    maLop: '25CT114',
  },
];

export const layDanhSachSinhVien = (): ISinhVienDTO[] => {
  return danhSachSinhVien.map((sinhVien) => ({ ...sinhVien }));
};

export const timSinhVienTheoMa = (maSV: string): ISinhVienDTO | undefined => {
  return danhSachSinhVien.find((sinhVien) => sinhVien.maSV === maSV);
};

const laBanGhi = (input: unknown): input is Record<string, unknown> => {
  return typeof input === 'object' && input !== null && !Array.isArray(input);
};

const layTruongBatBuoc = (
  input: Record<string, unknown>,
  field: keyof ISinhVienDTO,
): string => {
  const value = input[field];
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new AppError(`Trường ${field} là bắt buộc và phải là chuỗi`, 400);
  }
  return value.trim();
};

const chuanHoaSinhVien = (input: unknown): ISinhVienDTO => {
  if (!laBanGhi(input)) {
    throw new AppError('Dữ liệu sinh viên không hợp lệ', 400);
  }

  return {
    maSV: layTruongBatBuoc(input, 'maSV'),
    hoTen: layTruongBatBuoc(input, 'hoTen'),
    email: layTruongBatBuoc(input, 'email'),
    maLop: layTruongBatBuoc(input, 'maLop'),
  };
};

export const themSinhVien = (input: unknown): ISinhVienDTO => {
  const sinhVien = chuanHoaSinhVien(input);
  const maSVDaTonTai = danhSachSinhVien.some(
    (item) => item.maSV.toLowerCase() === sinhVien.maSV.toLowerCase(),
  );

  if (maSVDaTonTai) {
    throw new AppError('Mã sinh viên đã tồn tại', 409);
  }

  danhSachSinhVien.push(sinhVien);
  return { ...sinhVien };
};
