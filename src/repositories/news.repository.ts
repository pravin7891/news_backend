"use strict";
import db from "#models";
const { News, UploadedFile, User}: { News?: any, UploadedFile?: any, User?: any } = await db;
import { Op } from "sequelize";
import isEmpty from "../validations/isEmpty";

export const getAllNews = async (s='', page=1, perPage=15, sortOn='publishedAt', sortBy='DESC') => {
  try {
    const where: any = {};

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
    const options: any = {
      include: [
        { model: UploadedFile, as: "files"},
      ],
      order: [
        [sortOn, sortBy.toUpperCase()]
      ],
      offset,
      limit: perPage
    }
    const resultCount = await News.count({ where });
    options.where = where; 
    const list = await News.findAll(options); 
    return { list, totalCount: resultCount};
  } catch(e) { console.log("DB ERROR: ", e)}
  finally {}
}
export const getNewsBySlug = async (slug: string, includeImage= false, includeUser = false) => {
  try {
    const opt: { where?: any, include?: Array<any>} = { where: { slug }}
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

export const getNews = async (id: number, includeImage= false, includeUser = false) => {
    try {
      const opt: { where?: any, include?: Array<any>} = {}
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
export const getNewsByReportId = async (reportId: number) => {
  try {
    return await News.findOne({ 
      where: { reportId } }); 
  } finally {}
}
export const storeNews = async (createObj: object) => {
  try {
    return await News.create(createObj); 
  } finally {}
}
export const updateNews = async (id: number, updateObj: object, clearUploadedFiles = false) => {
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
export const bulkUpdateByIds = async (ids: Array<number>, updateObj: object) => {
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