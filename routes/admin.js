const express = require('express');
const adminRouter = express.Router();
const {userHomeViewHandler, logoutHandler} = require('./../controllers/backend/dashboard');
adminRouter.get('/dashboard', userHomeViewHandler);
adminRouter.get('/logout', logoutHandler);
module.exports = adminRouter;