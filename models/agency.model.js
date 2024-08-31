'use strict';
import {
  Model, DataTypes
} from 'sequelize';

export default (sequelize, DataTypes) => {
  class Agency extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Agency.init({
    name: DataTypes.STRING,
    slug: DataTypes.STRING,
    website: DataTypes.STRING,
    contact_name: DataTypes.STRING,
    email_id: DataTypes.STRING,
    contact_number: DataTypes.STRING,
    isActive: DataTypes.BOOLEAN
  }, {
    sequelize,
    timestamps: true,
    tableName: 'agencies',
    modelName: 'Agency',
  });
  return Agency;
};