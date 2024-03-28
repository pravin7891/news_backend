'use strict';
const {
  Model
} = require('sequelize');
const {Report} = require('./index');
module.exports = (sequelize, DataTypes) => {
  class Category extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.hasMany(models.Report,{
        foreignKey: 'categoryId',
        as: "reports"
      })
    }
  }
  Category.init({
    name: DataTypes.STRING,
    slug: DataTypes.STRING,
    description: DataTypes.TEXT
  }, {
    sequelize,
    timestamps: true,
    tableName: 'categories',
    modelName: 'Category',
  });
  return Category;
};