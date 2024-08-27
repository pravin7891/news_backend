/**
 * This file has definations of API Routes in Admin panel
 */
const multer  = require('multer')
const upload = multer({ dest: 'public/assets/' })
const express = require('express');
const adminApiRouter = express.Router();
const { getAllReports, addReport, updateReport, applyBulkActions} = require('../controllers/backend/api/reports.controller');
const { getAllCategories, applyBulkActionsCategories, storeCategory} = require('../controllers/backend/api/categories.controller');
const { getUsers, createUser, applyBulkActionsUsers } = require('../controllers/backend/api/users.controller');
const profileController = require('../controllers/backend/api/profile.controller');
const prApiController = require('../controllers/backend/api/pr.controller');
const newsApiController = require('../controllers/backend/api/news.controller');
const sitemapApiController = require('../controllers/backend/api/sitemap.controller');
const uploadsApiController = require('../controllers/backend/api/uploads.controller');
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

//News
adminApiRouter.route('/news')
                .get(newsApiController.getAllNews)
                .post(upload.single('featuredImage'), newsApiController.addNews);
adminApiRouter.route('/news/:id').get(newsApiController.getNews)
                .post(upload.single('featuredImage'), newsApiController.updateNews);
//Pressreleases
adminApiRouter.route('/pressreleases')
                .get(prApiController.getAllPressreleases)
                .post(upload.single('featuredImage'), prApiController.addPressrelease);
adminApiRouter.route('/pressreleases/:id').get(prApiController.getPressrelease)
                .post(upload.single('featuredImage'), prApiController.updatePressrelease);

// Sitemaps
adminApiRouter.get('/sitemaps', sitemapApiController.getAllSitemaps);
adminApiRouter.post('/sitemaps', sitemapApiController.generateSitemap);
adminApiRouter.put('/sitemaps/bulkActions', sitemapApiController.applyBulkActions);

//Report API Routes
adminApiRouter.get('/reports', getAllReports);
adminApiRouter.put('/reports/bulkActions', applyBulkActions);
adminApiRouter.post('/reports/add', addReport);
adminApiRouter.post('/reports/edit/:id', updateReport);

//Account Profile
adminApiRouter.get('/account/profile', profileController.getProfile);

//Uploads

adminApiRouter.post('/uploads', upload.array('assets', 10), uploadsApiController.uploadAssets);

module.exports = adminApiRouter;