'use strict';
import {
  Model, DataTypes
} from 'sequelize';

export default (sequelize, DataTypes) => {
  class Role extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here      
      this.belongsToMany(models.Permission, {
        through: 'roles_permissions',
        as: 'permissions',
        foreignKey: 'roleId',
        otherKey: 'permissionId'
      });
    }
  }
  Role.init({
    name: DataTypes.STRING,
    description: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Role',
    tableName: "acl_roles"
  });
  return Role;
};