'use strict';
import {
  Model
} from 'sequelize';
export default (sequelize, DataTypes) => {
  class News extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association herep
      this.belongsTo(models.User, { as: "user"})

      this.hasMany(models.UploadedFile, {
        foreignKey: 'uploadableId',
        constraints: false,
        as: "files",
        scope: {
          uploadableType: 'news'
        }
      });
    }
  }
  News.init({
    userId: DataTypes.BIGINT,
    headline: DataTypes.STRING,
    slug: DataTypes.STRING,
    featuredImage: DataTypes.STRING,
    description: DataTypes.STRING,
    content: DataTypes.TEXT('long'),
    publishedAt: DataTypes.DATE,
    fullSlug: {
      type: DataTypes.VIRTUAL,
      get(){
          return `/news/${this.slug}`
      }
    },
    isPublished: {  
      type: DataTypes.VIRTUAL,
      get(){
        return this.publishedAt != null
      }
    }
  }, {
    sequelize,
    paranoid: true,
    timestamps: true,
    modelName: 'News',
    tableName: 'news'
  });
  return News;
};