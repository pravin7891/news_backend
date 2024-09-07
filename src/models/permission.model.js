'use strict';
import {
  Model
} from 'sequelize';

export default (sequelize, DataTypes) => {
  class Permission extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Permission.belongsToMany(models.Role, {
        through: 'roles_permissions',
        as: 'roles',
        foreignKey: 'permissionId',
        otherKey: 'roleId'
      });
    }
  }
  Permission.init({
    name: DataTypes.STRING,
    description: DataTypes.STRING
  }, {
    sequelize,
    timestamps: true,
    modelName: 'Permission',
    tableName: "acl_permissions"
  });
  return Permission;
};