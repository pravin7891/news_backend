/**
 * This file has definations of API Routes in Admin panel
 */
"use strict"
import express from 'express';
var adminApiRouter = express.Router({ mergeParams: true });
import { IsAdmin, permissionCheck } from '../middlewares/rbac.middleware.js';
import multer from 'multer';
const upload = multer({ dest: './uploads' })
import DtoValidate from "../middlewares/dtoValidation.middleware";
// import {}
// const { getAllReports, addReport, updateReport, applyBulkActions} = require('../controllers/backend/api/reports.controller');
import { getAllCategories, applyBulkActionsCategories, updateCategory, storeCategory} from '@controllersBackendApi/categories.controller';
import { getUsers, createUser, applyBulkActionsUsers } from '@controllersBackendApi/users.controller';
import { CreateUserDto } from '@dtos';
import { getProfile, updateProfile, getUserProfile, updateUserProfile, logoutUser } from '@controllersBackendApi/profile.controller';
import { UpdateProfileDto } from '../dto/users.dto';
import * as sitemapApiController from '@controllersBackendApi/sitemap.controller';
import { CreateCategoryDto, UpdateCategoryDto } from '../dto/categories.dto';
import { logIncomingReq } from '../middlewares/logging.middleware.js';
import mCRouter from './admin/news.route.js';
import aclRouter from './admin/acl.route';
import agenciesRouter from './admin/agencies.route';

// all api incming requests with method and path
adminApiRouter.use(logIncomingReq);

//Category API Routes
adminApiRouter.get('/categories', getAllCategories);
adminApiRouter.post('/categories', DtoValidate(CreateCategoryDto), storeCategory);
adminApiRouter.post('/categories/:id', DtoValidate(UpdateCategoryDto), updateCategory);
adminApiRouter.put('/categories/bulkActions', applyBulkActionsCategories);

// Nested routers
adminApiRouter.use("/acl", aclRouter);
adminApiRouter.use("/news", mCRouter);
adminApiRouter.use("/agencies", agenciesRouter);

// Users
adminApiRouter.route('/users')
                .get(getUsers)
                .post(DtoValidate(CreateUserDto), createUser);
// adminApiRouter.put('/users/bulkActions', applyBulkActionsUsers);

// Sitemaps
adminApiRouter.get('/sitemaps', sitemapApiController.getAllSitemaps);
adminApiRouter.post('/sitemaps', sitemapApiController.generateSitemap);
adminApiRouter.put('/sitemaps/bulkActions', sitemapApiController.applyBulkActions);

// //Account Profile
adminApiRouter.route('/profile')
                .get(getProfile)
                .post(upload.single('profilePicture'), DtoValidate(UpdateProfileDto), updateProfile);

// update other user profile
// ONLY ADMINS
adminApiRouter.route('/:id/profile')
                .post(IsAdmin, upload.single('profilePicture'), updateUserProfile);

adminApiRouter.post('/logout', logoutUser);
//Uploads

// adminApiRouter.post('/uploads', upload.array('assets', 10), uploadsApiController.uploadAssets);

export default adminApiRouter;