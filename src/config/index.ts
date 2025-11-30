export const config = () => ({
  database: {
    host: process.env.DB_HOST,
    name: process.env.DB_NAME,
    port: +process.env.DB_PORT!,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
  },
  app: {
    JWT_SECRET: process.env.JWT_SECRET || 'super-secret',
    NODE_ENV: process.env.NODE_ENV || 'development',
    port: process.env.PORT || 3000,
  },
});
