"use strict";
import db from "#models";
const { UploadedFile }: { UploadedFile?: any } = await db;
import { Op } from "sequelize";
import isEmpty from "../validations/isEmpty";

const getAllUploadedFiles = async (s='', page=1, perPage=15) => {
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
    const options: { where?: any} = { }

    const resultCount = await UploadedFile.count({ where });
    options.where = where; 
    const list = await UploadedFile.findAll(options); 
    return { list, totalCount: resultCount};
  } finally {}
}

const getUploadedFile = async (id: number) => {
    try {
      return await UploadedFile.findByPk(id); 
    } finally {}
}
const getUploadedFileByReportId = async (reportId: number) => {
  try {
    return await UploadedFile.findOne({ 
      where: { reportId } }); 
  } finally {}
}
const storeUploadedFile = async (createObj: any) => {
  try {
    return await UploadedFile.create(createObj); 
  } finally {}
}
const updateUploadedFile = async (id: number, updateObj: any, uploadedType: string) => {
  try {
    await UploadedFile.destroy({
      where: {
        uploadableId: id,
        uploadableType: uploadedType
      },
    });
    return await UploadedFile.update(updateObj, {
      where: {
        id
      }
    });
  } finally {}
}
const deleteUploadedByIds = async (uploadableIds=[], uploadableType: string) => {
  try {
    return await UploadedFile.destroy({
      where: {
        uploadableId: {
          [Op.in]: uploadableIds
        },
        uploadableType
      }
    });
  } finally {}
}

export  {
  getAllUploadedFiles, storeUploadedFile, getUploadedFile, getUploadedFileByReportId, updateUploadedFile, deleteUploadedByIds
}