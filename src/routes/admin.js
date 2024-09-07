// const express = require('express');
// const adminRouter = express.Router();
// const {userHomeViewHandler, accountProfileViewHandler, logoutHandler} = require('../controllers/backend/dashboard.controller');
// const {categoriesListViewHandler} = require('../controllers/backend/categories.controller');
// const {agenciesListViewHandler} = require('../controllers/backend/agencies.controller');
// const { listViewHandler, addViewHandler, editViewHandler } = require('../controllers/backend/reports.controller');
// const { aclViewHandler } = require('../controllers/backend/acl.controller');
// const { usersViewHandler } = require('../controllers/backend/users.controller');
// const prController = require('../controllers/backend/pr.controller');
// const newsController = require('../controllers/backend/news.controller');
// const sitemapController = require('../controllers/backend/sitemap.controller');
// const commonController = require('../controllers/backend/common.controller');

// adminRouter.get('/dashboard', userHomeViewHandler);
// adminRouter.get('/account-profile', accountProfileViewHandler);

// //Categories
// adminRouter.get('/categories', categoriesListViewHandler);
// adminRouter.get('/agencies', agenciesListViewHandler);
// adminRouter.get('/acl', aclViewHandler);

// //Users Management
// adminRouter.get('/users', usersViewHandler);

// //Reports
// // adminRouter.get('/reports', listViewHandler);
// // adminRouter.get('/reports/add', addViewHandler);
// // adminRouter.get('/reports/edit', editViewHandler);
// //News
// adminRouter.get('/news', newsController.listViewHandler);
// adminRouter.get('/news/add', newsController.addViewHandler);
// adminRouter.get('/news/edit', newsController.editViewHandler);

// //Press Releases
// adminRouter.get('/pressreleases', prController.listViewHandler);
// adminRouter.get('/pressreleases/add', prController.addViewHandler);
// adminRouter.get('/pressreleases/edit', prController.editViewHandler);

// adminRouter.get('/sitemaps', sitemapController.listViewHandler);
// adminRouter.get('/uploads', commonController.viewAssetsHandler);

// // Others
// adminRouter.get('/logout', logoutHandler);  
// export  adminRouter;