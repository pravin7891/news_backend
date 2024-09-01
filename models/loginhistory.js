'use strict';
import {
  Model
} from 'sequelize';
export default (sequelize, DataTypes) => {
  class Loginhistory extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.User, {
          foreignKey: 'userId'
        })
    }
  }
  Loginhistory.init({
    userId: DataTypes.INTEGER,
    deviceType: DataTypes.STRING,
    deviceOs: DataTypes.STRING,
    userAgent: DataTypes.STRING,
    ipAddress: DataTypes.STRING,
    isActive: DataTypes.BOOLEAN
  }, {
    sequelize,
    timestamps: true,
    modelName: 'Loginhistory',
    tableName: 'loginhistories'
  });
  return Loginhistory;
};


//// ES6 Version for Models 
// import sequelize from 'sequelize';

// const model = sequelize.define('foo', {
//   createdAt: {
//       type: this.sequelize.DATE,
//       allowNull: false,
//   },
//   updatedAt: {
//       type: this.sequelize.DATE,
//       allowNull: true,
//   },
// });

// export default model;