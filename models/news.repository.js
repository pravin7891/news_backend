"use strict";
import db from "./index.js";
const { sequelize } = db;
import { Op } from "sequelize";
import isEmpty from "../validations/isEmpty.js";

const getAllNews = async (s='', page=1, perPage=15, sortOn='pubDate', sortBy='DESC') => {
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
        { model: sequelize.models.UploadedFile, as: "files"},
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

const getNews = async (id, includeImage= false) => {
    try {
      const opt = {}
      if(includeImage){
        opt.include = [
          { model: UploadedFile, as: "files"},
        ]
      }
      return await News.findByPk(id, opt); 
    } finally {}
}
const getNewsByReportId = async (reportId) => {
  try {
    return await News.findOne({ 
      where: { reportId } }); 
  } finally {}
}
const storeNews = async (createObj) => {
  try {
    return await News.create(createObj); 
  } finally {}
}
const updateNews = async (id, updateObj, clearUploadedFiles = false) => {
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
const bulkDeleteByIds = async (ids=[]) => {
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
const bulkUpdateByIds = async (ids, updateObj) => {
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
export  {
  getAllNews, storeNews, getNews, getNewsByReportId, updateNews,  bulkDeleteByIds, bulkUpdateByIds
}