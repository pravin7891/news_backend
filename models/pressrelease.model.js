'use strict';
import {
  Model
} from 'sequelize';

export default (sequelize, DataTypes) => {
  class Pressrelease extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // this.belongsTo(models.Report, {
      //   foreignKey: 'reportId'
      // })

      this.hasMany(models.UploadedFile, {
        foreignKey: 'uploadableId',
        constraints: false,
        as: "files",
        scope: {
          uploadableType: 'pressrelease'
        }
      });
    }
  }
  Pressrelease.init({
    title: DataTypes.STRING,
    slug: DataTypes.STRING,
    featuredImage: DataTypes.STRING,
    content: DataTypes.STRING,
    fullSlug: {
      type: DataTypes.VIRTUAL,
      get(){
          return `/pressrelease/${this.slug}`
      }
    }
  }, {
    sequelize,
    timestamps: true,
    modelName: 'Pressrelease',
    tableName: 'pressreleases'
  });
  return Pressrelease;
};