"use strict"
import express from 'express';
var siteRouter = express.Router();
import { Routes } from "./customRoutes.js";
import {homeViewHandler, contactFormViewHandler, aboutUsViewHandler} from '../controllers/frontend/home.controller.js';
import {reportViewHandler, reportsListViewHandler} from '../controllers/frontend/reports.controller.js';

siteRouter.get('/', homeViewHandler);
siteRouter.get('/report-store', (req, res) => {res.render('index', { title: 'Welcome to ExpressJS report-store'}); });
siteRouter.get('/aboutus', aboutUsViewHandler);
siteRouter.get('/contactus', contactFormViewHandler);

Routes.forEach(({route, middlewares, handler}) => {
    siteRouter.get(route, ...middlewares, handler);
})

export { siteRouter };