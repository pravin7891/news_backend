const {Role, Permission } = require('../models');
const { Op } = require("sequelize");
const isEmpty = require('../validations/isEmpty');

const getRole = async (id) => {
  try {
    const report = await Role.findByPk(id); 
    return report;
  } finally {}
}

const getRoleByName = async (name) => {
try {
  const role = await Role.findOne({ 
    where: { name } }); 
  return role;
} finally {}
}

const getAllRoles = async (page=1, perPage=15, sortOn='createdAt', sortBy='DESC') => {
    try {
      const where = {};
     
      const offset = (page - 1) * perPage;
      const options = {        
        order: [
          [sortOn, sortBy.toUpperCase()]
        ]
      }
      const resultCount = await Role.count({
        where
      });
      options.where = where; 
      const reports = await Role.findAll(options); 
      return { list: reports, totalCount: resultCount};
    } finally {}
}

const createRole = async (data) => {
  try {
    return await Role.create(data); 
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
// Permissions
const getAllPermissions = async (page=1, perPage=15, sortOn='createdAt', sortBy='DESC') => {
  try {
    const where = {};
   
    const offset = (page - 1) * perPage;
    const options = {        
      order: [
        [sortOn, sortBy.toUpperCase()]
      ]
    }
    const resultCount = await Permission.count({
      where
    });
    options.where = where; 
    const reports = await Permission.findAll(options); 
    return { list: reports, totalCount: resultCount};
  } finally {}
}

const createPermission = async (data) => {
  try {
    return await Permission.create(data); 
  } finally {}
}

module.exports = {
  getRole,
  getRoleByName,
  getAllRoles, 
  createRole, 
  bulkDeleteByIds, 
  getAllPermissions,
  createPermission
}