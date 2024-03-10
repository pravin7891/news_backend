const express = require('express');
const adminApiRouter = express.Router();
const { getAllReports} = require('../controllers/backend/api/reports.controller');
adminApiRouter.get('/reports', getAllReports);

module.exports = adminApiRouter;