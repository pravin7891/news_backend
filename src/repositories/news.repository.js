"use strict";
import db from "#models";
const { News, UploadedFile, User} = await db;
import { Op } from "sequelize";
import isEmpty from "../validations/isEmpty";

export const getAllNews = async (s='', page=1, perPage=15, sortOn='publishedAt', sortBy='DESC') => {
  try {
    const where = {};

    if(!isEmpty(s)){
      where[Op.or] = [
        {
          title: {
            [Op.like]: `%${s}%`
          }
        }
      ]
    }
    const offset = (page - 1) * perPage;
    const options = {
      include: [
        { model: UploadedFile, as: "files"},
      ],
      order: [
        [sortOn, sortBy.toUpperCase()]
      ],
      offset,
      limit: perPage
    }
    const resultCount = await News.count({
      where
    });
    options.where = where; 
    const list = await News.findAll(options); 
    return { list, totalCount: resultCount};
  } catch(e) { console.log("DB ERROR: ", e)}
  finally {}
}
export const getNewsBySlug = async (slug, includeImage= false, includeUser = false) => {
  try {
    const opt = { where: { slug }}
    opt.include = [];
    if(includeImage){
      opt.include.push({ model: UploadedFile, as: "files"})
    }
    if(includeUser){
      opt.include.push({ model: User, as: "user", attributes: ['id', 'firstName', 'email']})
    }
    return await News.findOne(opt); 
  } finally {}
}

export const getNews = async (id, includeImage= false, includeUser = false) => {
    try {
      const opt = {}
      opt.include = [];
      if(includeImage){
        opt.include.push({ model: UploadedFile, as: "files"})
      }
      if(includeUser){
        opt.include.push({ model: User, as: "user", attributes: ['id', 'firstName', 'email']})
      }
      return await News.findByPk(id, opt); 
    } finally {}
}
export const getNewsByReportId = async (reportId) => {
  try {
    return await News.findOne({ 
      where: { reportId } }); 
  } finally {}
}
export const storeNews = async (createObj) => {
  try {
    return await News.create(createObj); 
  } finally {}
}
export const updateNews = async (id, updateObj, clearUploadedFiles = false) => {
  try {
    await UploadedFile.destroy({
      where: {
        uploadableId: id,
        uploadableType: 'news'
      },
    });
    return await News.update(updateObj, {
      where: {
        id
      }
    });
  } finally {}
}
export const bulkDeleteByIds = async (ids=[]) => {
  try {
    return await News.destroy({
      where: {
        id: {
          [Op.in]: ids
        }
      }
    });
  } finally {}
}
export const bulkUpdateByIds = async (ids, updateObj) => {
  try {
    return await News.update(updateObj, {
      where: {
        id: {
          [Op.in]: ids
        }
      }
    });
  } finally {}
}