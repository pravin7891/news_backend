const { Pressrelease } = require('../models');
const { Op } = require("sequelize");

const getAllPressreleases = async () => {
  try {
    const list = await Pressrelease.findAll(); 
    return list;
  } finally {}
}

const getPressrelease = async (id) => {
    try {
      return await Pressrelease.findByPk(id); 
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
const updatePressrelease = async (id, updateObj) => {
  try {
    return await Report.update(updateObj, {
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