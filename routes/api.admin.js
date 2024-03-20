/**
 * This file has definations of API Routes in Admin panel
 */

const express = require('express');
const adminApiRouter = express.Router();
const { getAllReports, addReport, applyBulkActions} = require('../controllers/backend/api/reports.controller');
const { getAllCategories, storeCategory} = require('../controllers/backend/api/categories.controller');

//Category API Routes
adminApiRouter.get('/categories', getAllCategories);
adminApiRouter.post('/categories', storeCategory);
//Report API Routes
adminApiRouter.get('/reports', getAllReports);
adminApiRouter.put('/reports/bulkActions', applyBulkActions);
adminApiRouter.post('/reports/add', addReport);

module.exports = adminApiRouter;