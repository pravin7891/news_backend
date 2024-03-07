'use strict';
const {
  Model
} = require('sequelize');
const User = require('./user');
const Category = require('./category');
const Reportmeta = require('./reportmeta');
module.exports = (sequelize, DataTypes) => {
  class Report extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Report.belongsTo(User);
      Report.belongsTo(Category);
      Report.hasOne(Reportmeta, {
        onUpdate: 'CASCADE'
      })
    }
  }
  Report.init({
    user_id: DataTypes.INTEGER,
    category_id: DataTypes.INTEGER,
    title: DataTypes.STRING,
    slug: DataTypes.STRING,
    authors: DataTypes.STRING,
    description: DataTypes.STRING,
    keyword: DataTypes.STRING,
    pubDate: DataTypes.DATE,
    isDraft: DataTypes.BOOLEAN
  }, {
    sequelize,
    timestamps: true,
    tableName: 'reports',
    modelName: 'Report',
  });
  return Report;
};