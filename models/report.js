'use strict';
const {
  Model
} = require('sequelize');
const {User, Category, Reportmeta} = require('./index');
const dayjs = require('dayjs');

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
        foreignKey: 'userId',
        as: "user"
      });
      this.belongsTo(models.Category, {
        foreignKey: 'categoryId',
        as: "category"
      });
      this.hasOne(models.ReportMeta, {
        onUpdate: 'CASCADE'
      })
    }
  }
  Report.init({
    userId: DataTypes.INTEGER,
    categoryId: DataTypes.INTEGER,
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
    isDraft: DataTypes.BOOLEAN,
    pubDateStr: {
      type: DataTypes.VIRTUAL,
      get(){
          return `${dayjs(this.pubDate).format('ddd, MMM DD, YYYY  hh:mm A')}`
      }
    },
    titleWithLink: {
      type: DataTypes.VIRTUAL,
      get(){
          return `<a href="/report/${this.slug}" target="_blank" class="replink">${this.title}</a>`
      }
    }
  }, {
    sequelize,
    timestamps: true,
    tableName: 'reports',
    modelName: 'Report',
  });
  return Report;
};