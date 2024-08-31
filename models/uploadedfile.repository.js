"use strict";
import db from "./indexEs6.js";
const { UploadedFile } = await db;
import { Op } from "sequelize";
import isEmpty from "../validations/isEmpty.js";

const getAllUploadedFiles = async (s='', page=1, perPage=15) => {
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
          }
    const resultCount = await sequelize.models.UploadedFile.count({
      where
    });
    options.where = where; 
    const list = await sequelize.models.UploadedFile.findAll(options); 
    return { list, totalCount: resultCount};
  } finally {}
}

const getUploadedFile = async (id) => {
    try {
      return await sequelize.models.UploadedFile.findByPk(id); 
    } finally {}
}
const getUploadedFileByReportId = async (reportId) => {
  try {
    return await sequelize.models.UploadedFile.findOne({ 
      where: { reportId } }); 
  } finally {}
}
const storeUploadedFile = async (createObj) => {
  try {
    return await sequelize.models.UploadedFile.create(createObj); 
  } finally {}
}
const updateUploadedFile = async (id, updateObj) => {
  try {
    await sequelize.models.UploadedFile.destroy({
      where: {
        uploadableId: id,
        uploadableType: 'pressrelease'
      },
    });
    return await sequelize.models.UploadedFile.update(updateObj, {
      where: {
        id
      }
    });
  } finally {}
}
const deleteUploadedByIds = async (uploadableIds=[], uploadableType) => {
  try {
    return await sequelize.models.UploadedFile.destroy({
      where: {
        uploadableId: {
          [Op.in]: ids
        },
        uploadableType
      }
    });
  } finally {}
}

export  {
  getAllUploadedFiles, storeUploadedFile, getUploadedFile, getUploadedFileByReportId, updateUploadedFile, deleteUploadedByIds
}