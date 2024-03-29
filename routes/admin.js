const express = require('express');
const adminRouter = express.Router();
const {userHomeViewHandler, logoutHandler} = require('../controllers/backend/dashboard.controller');
const {categoriesListViewHandler} = require('../controllers/backend/categories.controller');
const { listViewHandler, addViewHandler, editViewHandler } = require('../controllers/backend/reports.controller');
const { aclViewHandler } = require('../controllers/backend/acl.controller');

//Categories
adminRouter.get('/categories', categoriesListViewHandler);
adminRouter.get('/acl', aclViewHandler);

//Reports
adminRouter.get('/dashboard', userHomeViewHandler);
adminRouter.get('/reports', listViewHandler);
adminRouter.get('/reports/add', addViewHandler);
adminRouter.get('/reports/edit', editViewHandler);

// Others
adminRouter.get('/logout', logoutHandler);
module.exports = adminRouter;