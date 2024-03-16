const {Report, ReportMeta} = require('../models');

const getAll = async (id) => {
    try {
      const reports = await Report.findAll(); 
      return reports;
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
module.exports = {
  getAll, createReport, createReportMeta
}