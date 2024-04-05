/**
 * This file has definations of API Routes in Admin panel
 */

const express = require('express');
const adminApiRouter = express.Router();
const { getAllReports, addReport, updateReport, applyBulkActions} = require('../controllers/backend/api/reports.controller');
const { getAllCategories, applyBulkActionsCategories, storeCategory} = require('../controllers/backend/api/categories.controller');
const { getUsers, createUser, applyBulkActionsUsers } = require('../controllers/backend/api/users.controller');
const { getRoles, storeRole, storePermission, getPermissions, assignPermissionsToRoles, applyBulkActions:applyBulkActionsAcl} = require('../controllers/backend/api/acl.controller');

//Category API Routes
adminApiRouter.get('/categories', getAllCategories);
adminApiRouter.post('/categories', storeCategory);
adminApiRouter.put('/categories/bulkActions', applyBulkActionsCategories);
//ACL Routes
adminApiRouter.route('/acl/bulkActions').put(applyBulkActionsAcl);
adminApiRouter.route('/acl/assign-permissions').post(assignPermissionsToRoles);
adminApiRouter.route('/roles').get(getRoles).post(storeRole);
adminApiRouter.route('/permissions').get(getPermissions).post(storePermission);
// Users
adminApiRouter.route('/users').get(getUsers).post(createUser);
adminApiRouter.put('/users/bulkActions', applyBulkActionsUsers);


//Report API Routes
adminApiRouter.get('/reports', getAllReports);
adminApiRouter.put('/reports/bulkActions', applyBulkActions);
adminApiRouter.post('/reports/add', addReport);
adminApiRouter.post('/reports/edit/:id', updateReport);

module.exports = adminApiRouter;