import 'dotenv/config';
// require('dotenv').config().parsed;

let config = {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT,
    migrationStorageTableName: "sequelize_migrations",
    seederStorageTableName: "sequelize_seeds"
};

export default {
    development: config,
    test: config,
    production: config
}