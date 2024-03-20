const {Report, Category, User, ReportMeta} = require('../models');
const { Op } = require("sequelize");
const isEmpty = require('../validations/isEmpty');
const getAll = async (s='', categoryId='', page=1, perPage=15, sortOn='pubDate', sortBy='DESC') => {
    try {
      const where = {};
      if(!isEmpty(categoryId)){
        where.categoryId = categoryId
      }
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
        attributes: ['id', 'title', 'slug', 'titleWithLink', 'pubDate', 'pubDateStr', 'isDraft', 'baseYear', 'forecastYear', 'marketSizeBaseYear', 'marketSizeForecastYear', 'authors', 'createdAt', 'updatedAt'],
        include: [
          { model: User, as: "user", attributes: ['firstName', 'lastName', 'fullName']},
          {model: Category, as: "category", attributes: ['name', 'slug']}
        ],
        order: [
          [sortOn, sortBy.toUpperCase()]
        ],
        offset,
        limit: perPage
      }
      const resultCount = await Report.count({
        where
      });
      options.where = where; 
      const reports = await Report.findAll(options); 
      return { list: reports, totalCount: resultCount};
    } finally {}
}

const createReport = async (data) => {
  try {
    return await Report.create(data); 
  } finally {}
}
const createReportMeta = async (report_id, data) => {
  try {
    return await ReportMeta.create({
      report_id,
      ...data
    }); 
  } finally {}
}

const bulkDeleteByIds = async (ids=[]) => {
  try {
    return await Report.destroy({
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
    return await Report.update(updateObj, {
      where: {
        id: {
          [Op.in]: ids
        }
      }
    });
  } finally {}
}
module.exports = {
  getAll, createReport, createReportMeta, bulkDeleteByIds, bulkUpdateByIds
}