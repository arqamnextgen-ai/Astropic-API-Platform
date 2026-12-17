import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

export const CONFIG = {
  PORT: process.env.PORT ? parseInt(process.env.PORT, 10) : 4000,
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
  JWT_SECRET: process.env.JWT_SECRET || 'astropic_sovereign_jwt_secret_entropy_98124',
  DATA_DIR: path.resolve(process.cwd(), 'data'),
  API_VERSION: 'v1',
  DEFAULT_PROJECT_ID: 'proj_astropic_default_01',
  RATE_LIMIT_DEFAULT_RPM: 120,
};
