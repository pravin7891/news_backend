'use strict';
const {
  Model
} = require('sequelize');
const {User, Category, Reportmeta} = require('./index');

module.exports = (sequelize, DataTypes) => {
  class Report extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.User, {
        foreignKey: 'userId'
      });
      this.belongsTo(models.Category, {
        foreignKey: 'categoryId'
      });
      this.hasOne(models.ReportMeta, {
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
    description: DataTypes.TEXT,
    keyword: DataTypes.STRING,
    cagr: DataTypes.STRING,
    baseYear: DataTypes.STRING,
    forecastYear: DataTypes.STRING,
    marketSizeBaseYear: DataTypes.STRING,
    marketSizeForecastYear: DataTypes.STRING,
    singleUser: DataTypes.INTEGER,
    multiUser: DataTypes.INTEGER,
    corporateUser: DataTypes.INTEGER,
    metaTitle: DataTypes.STRING,
    metaDescription: DataTypes.STRING,
    metaKeywords: DataTypes.STRING,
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