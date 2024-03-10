const express = require('express');
const adminRouter = express.Router();
const {userHomeViewHandler, logoutHandler} = require('../controllers/backend/dashboard.controller');
adminRouter.get('/dashboard', userHomeViewHandler);
adminRouter.get('/logout', logoutHandler);
module.exports = adminRouter;