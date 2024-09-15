/**
 * This file has definations of API Routes in Admin panel
 */
"use strict"
import express from 'express';
var adminApiRouter = express.Router();
import { permissionCheck } from '../middlewares/rbac.middleware.js';
import multer from 'multer';
const upload = multer({ dest: './uploads' })
import DtoValidate from "../middlewares/dtoValidation.middleware";
// import {}
// const { getAllReports, addReport, updateReport, applyBulkActions} = require('../controllers/backend/api/reports.controller');
import { getAllCategories, applyBulkActionsCategories, updateCategory, storeCategory} from '@controllersBackendApi/categories.controller';
import { getUsers, createUser, applyBulkActionsUsers } from '@controllersBackendApi/users.controller';
// const prApiController = require('../controllers/backend/api/pr.controller');
// const newsApiController = require('../controllers/backend/api/news.controller');
import { getProfile, updateProfile, logoutUser } from '@controllersBackendApi/profile.controller';
import { UpdateProfileDto } from '../dto/users.dto';
import { getAllNews, addNews, getNews, updateNews } from "@controllersBackendApi/news.controller"
import { CreateNewsDto, PatchNewsDto, CreateUserDto } from '@dtos';
import * as sitemapApiController from '@controllersBackendApi/sitemap.controller';
import { getRoles, storeRole, storePermission, getPermissions, assignPermissionsToRoles, applyBulkActions, assignRolesToUsers } from '@controllersBackendApi/acl.controller';
import { CreatePermissionDto, CreateRoleDto } from '../dto/acl.dto';
import { CreateCategoryDto, UpdateCategoryDto } from '../dto/categories.dto';
import { logIncomingReq } from '../middlewares/logging.middleware.js';

// all api incming requests with method and path
adminApiRouter.use(logIncomingReq);

//Category API Routes
adminApiRouter.get('/categories', getAllCategories);
adminApiRouter.post('/categories', DtoValidate(CreateCategoryDto), storeCategory);
adminApiRouter.post('/categories/:id', DtoValidate(UpdateCategoryDto), updateCategory);
adminApiRouter.put('/categories/bulkActions', applyBulkActionsCategories);
// //ACL Routes
// var aclRouter = express.Router();
// aclRouter.use((req, res, next) =>{
//     console.log(`Request for ACL Router only`);
// })
// aclRouter.route('/acl/bulkActions').put(applyBulkActionsAcl);
adminApiRouter.route('/assign-permissions')
                .post(assignPermissionsToRoles);
adminApiRouter.route('/assign-roles')
                .post(assignRolesToUsers);
adminApiRouter.route('/roles')
                .get(getRoles)
                .post(DtoValidate(CreateRoleDto), storeRole);
adminApiRouter.route('/permissions')
                .get(getPermissions);
                // .post(DtoValidate(CreatePermissionDto), storePermission);
// Users
adminApiRouter.route('/users')
                .get(getUsers)
                .post(DtoValidate(CreateUserDto), createUser);
// adminApiRouter.put('/users/bulkActions', applyBulkActionsUsers);

//News
adminApiRouter.route('/news')
                .get(getAllNews)
                 .post(permissionCheck('create_category'),upload.single('featuredImage'), DtoValidate(CreateNewsDto), addNews);
adminApiRouter.route('/news/:id').get(getNews)
                .post(upload.single('featuredImage'), DtoValidate(PatchNewsDto), updateNews);
//Pressreleases
// adminApiRouter.route('/pressreleases')
//                 .get(prApiController.getAllPressreleases)
//                 .post(upload.single('featuredImage'), prApiController.addPressrelease);
// adminApiRouter.route('/pressreleases/:id').get(prApiController.getPressrelease)
//                 .post(upload.single('featuredImage'), prApiController.updatePressrelease);

// Sitemaps
adminApiRouter.get('/sitemaps', sitemapApiController.getAllSitemaps);
adminApiRouter.post('/sitemaps', sitemapApiController.generateSitemap);
adminApiRouter.put('/sitemaps/bulkActions', sitemapApiController.applyBulkActions);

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