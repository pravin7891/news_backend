
import { readdirSync } from "fs";
import path , { basename, dirname } from "path";
import { Sequelize, DataTypes } from "sequelize";
import { fileURLToPath } from 'url';
import 'dotenv/config';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const db = {};
console.log("Crdds: ", process.env.DB_DATABASE, process.env.DB_USER, process.env.DB_PASSWORD)
const sequelize = new Sequelize(process.env.DB_DATABASE, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: 'mysql' /* one of 'mysql' | 'postgres' | 'sqlite' | 'mariadb' | 'mssql' | 'db2' | 'snowflake' | 'oracle' */
  });

export default (async () => {
  console.log("basename: ", basename);
  const files = readdirSync(__dirname)
    .filter(
      file => {
            return (
              file.indexOf('.') !== 0 &&
              file !== "index.js" &&
              file !== basename &&
              file.slice(-3) === '.js' &&
              file.indexOf('.model.js') > 0 
            );
          })

  for await (const file of files) {
    const model = await import(`./${file}`);
    // const model = await import(path.resolve("src", "models", `${file}`))
    console.log("file: ", file);
    const namedModel = model.default(sequelize, DataTypes);
    db[namedModel.name] = namedModel;
  }

  Object.keys(db).forEach((modelName) => {
    if (db[modelName].associate) {
      db[modelName].associate(db);
    }
  });

  db.sequelize = sequelize;
  db.Sequelize = Sequelize;
  return db;
})();