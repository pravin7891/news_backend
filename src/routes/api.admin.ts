/**
 * This file has definations of API Routes in Admin panel
 */
"use strict"
import express from 'express';
var adminApiRouter = express.Router();
// import { permissionCheck } from '../middlewares/rbac.middleware.js';
import multer from 'multer';
const upload = multer({ dest: './uploads' })
import DtoValidate from "../middlewares/dtoValidation.middleware";
// import {}
// const { getAllReports, addReport, updateReport, applyBulkActions} = require('../controllers/backend/api/reports.controller');
// const { getAllCategories, applyBulkActionsCategories, storeCategory} = require('../controllers/backend/api/categories.controller');
// const { getUsers, createUser, applyBulkActionsUsers } = require('../controllers/backend/api/users.controller');
// const prApiController = require('../controllers/backend/api/pr.controller');
// const newsApiController = require('../controllers/backend/api/news.controller');
import { getProfile, updateProfile, logoutUser } from '../controllers/backend/api/profile.controller';
import { UpdateProfileDto } from '../dto/users/user.dto';
import { getAllNews, addNews, getNews, updateNews } from "../controllers/backend/api/news.controller"
import { CreateNewsDto, PatchNewsDto } from '../dto/news.dto';
import UniqueValue from '../middlewares/uniqueSlug.middleware';
// const sitemapApiController = require('../controllers/backend/api/sitemap.controller');
// const uploadsApiController = require('../controllers/backend/api/uploads.controller');
// const { getRoles, storeRole, storePermission, getPermissions, assignPermissionsToRoles, applyBulkActions:applyBulkActionsAcl} = require('../controllers/backend/api/acl.controller');


//Category API Routes
// adminApiRouter.get('/categories', getAllCategories);
// adminApiRouter.post('/categories', storeCategory);
// adminApiRouter.put('/categories/bulkActions', applyBulkActionsCategories);
// //ACL Routes
// adminApiRouter.route('/acl/bulkActions').put(applyBulkActionsAcl);
// adminApiRouter.route('/acl/assign-permissions').post(assignPermissionsToRoles);
// adminApiRouter.route('/roles').get(getRoles).post(storeRole);
// adminApiRouter.route('/permissions').get(getPermissions).post(storePermission);
// Users
// adminApiRouter.route('/users').get(getUsers).post(createUser);
// adminApiRouter.put('/users/bulkActions', applyBulkActionsUsers);

//News
adminApiRouter.route('/news')
                .get(getAllNews)
                 .post(upload.single('featuredImage'), DtoValidate(CreateNewsDto), addNews);
adminApiRouter.route('/news/:id').get(getNews)
                .post(upload.single('featuredImage'), DtoValidate(PatchNewsDto), updateNews);
//Pressreleases
// adminApiRouter.route('/pressreleases')
//                 .get(prApiController.getAllPressreleases)
//                 .post(upload.single('featuredImage'), prApiController.addPressrelease);
// adminApiRouter.route('/pressreleases/:id').get(prApiController.getPressrelease)
//                 .post(upload.single('featuredImage'), prApiController.updatePressrelease);

// Sitemaps
// adminApiRouter.get('/sitemaps', sitemapApiController.getAllSitemaps);
// adminApiRouter.post('/sitemaps', sitemapApiController.generateSitemap);
// adminApiRouter.put('/sitemaps/bulkActions', sitemapApiController.applyBulkActions);

// //Report API Routes
// adminApiRouter.get('/reports', getAllReports);
// adminApiRouter.put('/reports/bulkActions', applyBulkActions);
// adminApiRouter.post('/reports/add', addReport);
// adminApiRouter.post('/reports/edit/:id', updateReport);

// //Account Profile
// adminApiRouter.get('/profile', permissionCheck('manage_categories'), getProfile)
adminApiRouter.route('/profile')
                .get(getProfile)
                .post(upload.single('profilePicture'), DtoValidate(UpdateProfileDto), updateProfile);
adminApiRouter.post('/logout', logoutUser);

//Uploads

// adminApiRouter.post('/uploads', upload.array('assets', 10), uploadsApiController.uploadAssets);

export default adminApiRouter;