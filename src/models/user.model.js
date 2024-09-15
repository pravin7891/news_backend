'use strict';
import {
  Model
} from 'sequelize';
import validator from 'validator';
import { encryptString } from "#utils";

export default (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.hasMany(models.News,{
        foreignKey: 'userId',
        as: "news"
      });

      this.belongsToMany(models.Role, {
        through: 'users_roles',
        foreignKey: 'userId',
        as: "roles"
      });
    }
  }
  User.init({
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    fullName: {
      type: DataTypes.VIRTUAL,
      get() {
        return validator.trim(`${this.firstName} ${this.lastName ?? ''}`);
      },
      set(value) {
        throw new Error('Do not try to set the `fullName` value!');
      }
    },
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    profilePicture: DataTypes.TEXT('medium'),
    isEmailVerified: DataTypes.BOOLEAN,
    emailVerificationCode: DataTypes.STRING,
    token: DataTypes.STRING,
    tokenExpireAt: DataTypes.DATE,
    isActive: DataTypes.BOOLEAN
  }, {
    hooks: {
      beforeCreate: (user, options) => {
        if(user?.password){
          // user.password = encryptString(user.password)
          user.setDataValue('password', encryptString(user.password));
        }
        return user;
      },
      beforeUpdate: (user, options) => {
        if(user?.password){
          // user.password = encryptString(user.password)
          user.setDataValue('password', encryptString(user.password));
        }
        return user;
      },
    },
    sequelize,
    timestamps: true,
    paranoid: true,
    tableName: 'users',
    modelName: 'User',
  });
  return User;
}