/**
 * This file has definations of API Routes in Admin panel
 */

const express = require('express');
const adminApiRouter = express.Router();
const { getAllReports, addReport, updateReport, applyBulkActions} = require('../controllers/backend/api/reports.controller');
const { getAllCategories, storeCategory} = require('../controllers/backend/api/categories.controller');
const { getRoles, getPermissions} = require('../controllers/backend/api/acl.controller');

//Category API Routes
adminApiRouter.get('/categories', getAllCategories);
adminApiRouter.post('/categories', storeCategory);

//ACL Routes
adminApiRouter.get('/roles', getRoles);
adminApiRouter.get('/permissions', getPermissions);

//Report API Routes
adminApiRouter.get('/reports', getAllReports);
adminApiRouter.put('/reports/bulkActions', applyBulkActions);
adminApiRouter.post('/reports/add', addReport);
adminApiRouter.post('/reports/edit/:id', updateReport);

module.exports = adminApiRouter;