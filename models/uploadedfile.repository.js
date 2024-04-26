const { UploadedFile } = require('.');
const { Op } = require("sequelize");
const isEmpty = require('../validations/isEmpty');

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
    const resultCount = await UploadedFile.count({
      where
    });
    options.where = where; 
    const list = await UploadedFile.findAll(options); 
    return { list, totalCount: resultCount};
  } finally {}
}

const getUploadedFile = async (id) => {
    try {
      return await UploadedFile.findByPk(id); 
    } finally {}
}
const getUploadedFileByReportId = async (reportId) => {
  try {
    return await UploadedFile.findOne({ 
      where: { reportId } }); 
  } finally {}
}
const storeUploadedFile = async (createObj) => {
  try {
    return await UploadedFile.create(createObj); 
  } finally {}
}
const updateUploadedFile = async (id, updateObj) => {
  try {
    await UploadedFile.destroy({
      where: {
        uploadableId: id,
        uploadableType: 'pressrelease'
      },
    });
    return await UploadedFile.update(updateObj, {
      where: {
        id
      }
    });
  } finally {}
}
const deleteUploadedByIds = async (uploadableIds=[], uploadableType) => {
  try {
    return await UploadedFile.destroy({
      where: {
        uploadableId: {
          [Op.in]: ids
        },
        uploadableType
      }
    });
  } finally {}
}

module.exports = {
  getAllUploadedFiles, storeUploadedFile, getUploadedFile, getUploadedFileByReportId, updateUploadedFile, deleteUploadedByIds
}