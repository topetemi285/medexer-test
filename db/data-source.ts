import { DataSource, DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';
import { log } from 'console';
dotenv.config();

log('🌐 DB_HOST from env:', process.env.DB_HOST);

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  // url: process.env.DB_URL, // Use the DB_URL from .env for connection
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: ['dist/**/*.entity{.ts,.js}'],
  migrations: ['dist/db/migrations/*{.ts,.js}'],
  // ssl: {
  //   rejectUnauthorized: false,
  // },
  synchronize: true,
};

const dataSource = new DataSource(dataSourceOptions);
void dataSource
  .initialize()
  .then(() => {
    console.log('✅ DB connected successfully!');
  })
  .catch((err) => {
    console.error('❌ DB connection failed:', err);
  });

export default dataSource;
