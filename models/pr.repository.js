const { Pressrelease, UploadedFile } = require('.');
const { Op } = require("sequelize");
const isEmpty = require('../validations/isEmpty');

const getAllPressreleases = async (s='', page=1, perPage=15, sortOn='pubDate', sortBy='DESC') => {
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
    const resultCount = await Pressrelease.count({
      where
    });
    options.where = where; 
    const list = await Pressrelease.findAll(options); 
    return { list, totalCount: resultCount};
  } finally {}
}

const getPressrelease = async (id, includeImage= false) => {
    try {
      const opt = {}
      if(includeImage){
        opt.include = [
          { model: UploadedFile, as: "files"},
        ]
      }
      return await Pressrelease.findByPk(id, opt); 
    } finally {}
}
const getPressreleaseByReportId = async (reportId) => {
  try {
    return await Pressrelease.findOne({ 
      where: { reportId } }); 
  } finally {}
}
const storePressrelease = async (createObj) => {
  try {
    return await Pressrelease.create(createObj); 
  } finally {}
}
const updatePressrelease = async (id, updateObj, clearUploadedFiles = false) => {
  try {
    await UploadedFile.destroy({
      where: {
        uploadableId: id,
        uploadableType: 'pressrelease'
      },
    });
    return await Pressrelease.update(updateObj, {
      where: {
        id
      }
    });
  } finally {}
}
const bulkDeleteByIds = async (ids=[]) => {
  try {
    return await Pressrelease.destroy({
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
    return await Pressrelease.update(updateObj, {
      where: {
        id: {
          [Op.in]: ids
        }
      }
    });
  } finally {}
}
module.exports = {
  getAllPressreleases, storePressrelease, getPressrelease, getPressreleaseByReportId, updatePressrelease,  bulkDeleteByIds, bulkUpdateByIds
}