import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { sequelize } from './config/database.js';
import { errorMiddleware } from './middlewares/error.middleware.js';
import sinhVienRoutes from './routes/sinhVien.routes.js';
import { AppError } from './utils/AppError.js';

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 5000;

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT phải là số nguyên từ 1 đến 65535');
}

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Quản lý sinh viên đang hoạt động',
    data: { status: 'ok' },
  });
});

app.use('/api/v1/sinh-vien', sinhVienRoutes);

app.use((_req, _res, next) => {
  next(new AppError('Không tìm thấy đường dẫn', 404));
});

app.use(errorMiddleware);

const start = async (): Promise<void> => {
  await sequelize.authenticate();
  console.log('SQL Server kết nối thành công');

  app.listen(port, () => {
    console.log(`API running at http://localhost:${port}`);
  });
};

start().catch(async (error: unknown) => {
  console.error('Không thể khởi động API do lỗi kết nối SQL Server:', error);
  await sequelize.close();
  process.exitCode = 1;
});
