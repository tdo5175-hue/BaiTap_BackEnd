import { QueryTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const main = async (): Promise<void> => {
  try {
    await sequelize.authenticate();

    const [{ databaseName }] = await sequelize.query<{ databaseName: string }>(
      'SELECT DB_NAME() AS databaseName',
      { type: QueryTypes.SELECT },
    );

    if (databaseName !== process.env.DB_NAME) {
      throw new Error(
        `Đang kết nối nhầm database: nhận ${databaseName}, cần ${process.env.DB_NAME}`,
      );
    }

    await sequelize.query(
      'SELECT TOP (0) maSV, hoTen, email, maLop FROM dbo.SinhVien',
      { type: QueryTypes.SELECT },
    );

    console.log(`[OK] Kết nối SQL Server và đọc dbo.SinhVien trong ${databaseName}`);
  } catch (error) {
    console.error('[LỖI] Không thể xác minh kết nối/database/bảng SinhVien:', error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
};

await main();
