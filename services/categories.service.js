const { Category } = require('../models');

const getAll = async (id) => {
    try {
      const list = await Category.findAll(); 
      return list;
    } finally {}
}

const createCategory = async (data) => {
  try {
    return await Category.create(data); 
  } finally {}
}

module.exports = {
  getAll, createCategory
}