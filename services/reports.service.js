const {Report, Category, User, ReportMeta} = require('../models');
const { Op } = require("sequelize");
const isEmpty = require('../validations/isEmpty');

const getReport = async (id) => {
  try {
    const report = await Report.findByPk(id); 
    return report;
  } finally {}
}
const getReportMeta = async (reportId) => {
  try {
    const report = await ReportMeta.findOne({
      where: { reportId }
    }); 
    return report;
  } finally {}
}
const getReportBySlug = async (slug) => {
try {
  const report = await Report.findOne({ 
    attributes: ['email', 'password', 'isActive', 'isEmailVerified'],
    where: { slug } }); 
  return report;
} finally {}
}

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
const createReportMeta = async (reportId, data) => {
  try {
    return await ReportMeta.create({
      reportId,
      ...data
    }); 
  } finally {}
}
const updateReportById = async (id, updateObj) => {
  try {
    return await Report.update(updateObj, {
      where: {
        id
      }
    });
  } finally {}
}
const updateReportMetaByReportId = async (reportId, updateObj) => {
  try {
    return await Report.update(updateObj, {
      where: {
        reportId
      }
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
  getReport,
  getReportMeta,
  getReportBySlug,
  getAll, 
  createReport, 
  createReportMeta, 
  bulkDeleteByIds, 
  bulkUpdateByIds,
  updateReportMetaByReportId,
  updateReportById
}