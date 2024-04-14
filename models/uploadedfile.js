'use strict';
const {
  Model
} = require('sequelize');
const pressrelease = require('./pressrelease');
module.exports = (sequelize, DataTypes) => {
  const uppercaseFirst = str => `${str[0].toUpperCase()}${str.substr(1)}`;
  class UploadedFile extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.Pressrelease, { foreignKey: 'uploadableId', constraints: false });
      this.belongsTo(models.Report, { foreignKey: 'uploadableId', constraints: false });
    }
    getUploadble(options) {
      if (!this.uploadableType) return Promise.resolve(null);
      const mixinMethodName = `get${uppercaseFirst(this.uploadableType)}`;
      return this[mixinMethodName](options);
    }
  }
  
  UploadedFile.init({
    name: DataTypes.STRING,
    path: DataTypes.STRING,
    uploadableId: DataTypes.NUMBER,
    uploadableType: DataTypes.STRING,
    filetype: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'UploadedFile',
    tableName: 'uploadedfiles'
  });
  // this.addHook("afterFind", findResult => {
  //   if (!Array.isArray(findResult)) findResult = [findResult];
  //   for (const instance of findResult) {
  //     if (instance.uploadableType === "pressrelease" && instance.pressrelease !== undefined) {
  //       instance.uploadable = instance.pressrelease;
  //     } 
  //     // else if (instance.uploadableType === "report" && instance.report !== undefined) {
  //     //   instance.uploadable = instance.report;
  //     // }
  //     //instance.uploadable = instance[instance.uploadableType];
  //     // To prevent mistakes:
  //     delete instance.pressrelease;
  //     delete instance.dataValues.pressrelease;
  //     delete instance.report;
  //     delete instance.dataValues.report;
  //   }
  // });
  return UploadedFile;
};