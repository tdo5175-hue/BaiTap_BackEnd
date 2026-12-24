import 'dotenv/config';
import { Sequelize } from 'sequelize';

const requiredEnvironmentVariables = [
  'DB_HOST',
  'DB_PORT',
  'DB_NAME',
  'DB_USER',
  'DB_PASS',
] as const;

const getRequiredEnvironmentVariable = (name: (typeof requiredEnvironmentVariables)[number]): string => {
  const value = process.env[name];
  if (!value?.trim()) {
    throw new Error(`Thiếu biến môi trường ${name}; hãy tạo .env từ .env.example`);
  }
  return value;
};

for (const name of requiredEnvironmentVariables) {
  getRequiredEnvironmentVariable(name);
}

const dbPort = Number(getRequiredEnvironmentVariable('DB_PORT'));
if (!Number.isInteger(dbPort) || dbPort < 1 || dbPort > 65535) {
  throw new Error('DB_PORT phải là số nguyên từ 1 đến 65535');
}

export const sequelize = new Sequelize(
  getRequiredEnvironmentVariable('DB_NAME'),
  getRequiredEnvironmentVariable('DB_USER'),
  getRequiredEnvironmentVariable('DB_PASS'),
  {
    host: getRequiredEnvironmentVariable('DB_HOST'),
    port: dbPort,
    dialect: 'mssql',
    logging: false,
    dialectOptions: {
      options: {
        encrypt: false,
        trustServerCertificate: true,
      },
    },
  },
);
