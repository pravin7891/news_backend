"use strict";
import fs from "fs";
import path from "path";
import Sequelize from "sequelize";
const basename = path.basename(import.meta.filename);
import 'dotenv/config';
const db = {};

let sequelize;
// if (config.use_env_variable) {
//   sequelize = new Sequelize(process.env[config.use_env_variable], config);
// } else {
//   sequelize = new Sequelize(config.database, config.username, config.password, config);
// }
sequelize = new Sequelize(process.env.DB_DATABASE, process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect: 'mysql' /* one of 'mysql' | 'postgres' | 'sqlite' | 'mariadb' | 'mssql' | 'db2' | 'snowflake' | 'oracle' */
});
fs
  .readdirSync(import.meta.dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js' &&
      file.indexOf('.test.js') === -1 &&
      file.indexOf('.repository.js') === -1 
    );
  })
  .forEach(file => {
    const model = import(`./${file}`);
    // // const model = await import(path.resolve("src", "models", `${file}`))
    // console.log("file: ", file);
    // const namedModel = model.default(sequelize, DataTypes);
    // db[namedModel.name] = namedModel;
    // const model = require(path.join(import.meta.dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

//console.log("Models", db);
module.exports.db = db;