'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ReportMeta extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ReportMeta.init({
    report_id: DataTypes.INTEGER,
    content: DataTypes.TEXT('long'),
    toc: DataTypes.TEXT('long'),
    key_players: DataTypes.TEXT('long')
  }, {
    sequelize,
    timestamps:false,
    tableName: 'reports_meta',
    modelName: 'ReportMeta',
  });
  return ReportMeta;
};