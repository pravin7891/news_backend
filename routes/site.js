const express = require('express');
const siteRouter = express.Router();
const {Routes} = require('./customRoutes');
const {homeViewHandler, contactFormViewHandler, aboutUsViewHandler} = require('../controllers/frontend/home.controller');
const {reportViewHandler, reportsListViewHandler} = require('../controllers/frontend/reports.controller');
siteRouter.get('/', homeViewHandler);
siteRouter.get('/report-store', (req, res) => {res.render('index', { title: 'Welcome to ExpressJS report-store'}); });
siteRouter.get('/aboutus', aboutUsViewHandler);
siteRouter.get('/contactus', contactFormViewHandler);

Routes.forEach(({route, middlewares, handler}) => {
    siteRouter.get(route, ...middlewares, handler);
})
module.exports = siteRouter;