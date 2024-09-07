// const express = require('express');
//
import express from "express";
const app: express.Express = express();
// const bodyParser = require('body-parser');
import bodyParser from "body-parser";
import {siteRouter} from './routes/site';
// const siteRouter = require('./routes/site');
// const adminRouter = require('./routes/admin');
// const adminApiRouter = require('./routes/api.admin');
import adminApiRouter from "./routes/api.admin";
// const authRouter = require('./routes/auth');
import authRouter from "./routes/auth";
import 'dotenv/config';
// const helper = require('./resources/utils');
import * as helper from "./resources/utils/index";
import * as aclHelper from './resources/utils/acl_helper.js';
import {Routes} from './routes/customRoutes.js';
import session from 'express-session';
// import "./passport";
// import SequelizeStore from "connect-session-sequelize"; //(session.Store);
import { createLogger, format, transports} from 'winston';
const {combine, printf, timestamp, metadata} = format;
//initialize Database
// @type-ignore
import obj from "#models";
const { sequelize } = await obj;
declare namespace Express {
  export interface Request {
     user?: object
     session?: object
  }
}
// console.log("DB:" , await obj);
(async function(){
  try {
  await sequelize.authenticate();
  console.log('Database Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
})();

import { requiresJWTAuthentication } from './middlewares/index.js';
const loggerFormat = printf(({level, message, timestamp, ...metadata}) =>{
  let msg =   `{timestamp: ${timestamp} level: ${level} message: ${message}}`;
  if(metadata){
    Object.keys(metadata).forEach((k) =>{
      if(metadata[k] instanceof Error){
        metadata[k] = metadata[k].stack;
      }
    })
    msg += ' '+JSON.stringify(metadata);
  }
});

global.logger = createLogger({
  format: combine(timestamp(),loggerFormat),
  transports: [
    new transports.Console({
      level: 'info'
    })
  ]
})
//app.use(express.static('public'));
app.use('/static/', express.static( import.meta.dirname + '/public/static' ));
app.use('/plugins/', express.static( import.meta.dirname + '/public/plugins' ));
app.use('/assets/', express.static( import.meta.dirname + '/public/assets' ));
app.use('/sitemaps/', express.static( import.meta.dirname + '/public/sitemaps' ));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
// const seqSessionStore = new SequelizeStore({
//   db: sequelize,
// });
app.use(session({
  secret: 'hfs@3fg5ikhdFvbhjFGb',  // a secret string used to sign the session ID cookie
  // store: seqSessionStore,
  resave: false,  // don't save session if unmodified
  saveUninitialized: false,  // don't create session until something stored
  cookie: { maxAge: Date.now() + (30 * 21400 * 1000) } //30 * 21400 * 1000 cookie maxAge set to 1 week.
}));
// seqSessionStore.sync(); 
//expose url to view
app.use ((req, res, next) => {
  let baseUrl = '';
  res.app.locals.originalUrl = req.originalUrl;
  res.app.locals.url = req.url;
  res.app.locals.query = req.query;
  res.app.locals.urlSegments = req.originalUrl.replace(/^\/+|\/+$/g, '');
  if(res.app.locals.originalUrl.indexOf('?') > 0) {
    res.app.locals.originalUrl = res.app.locals.originalUrl.split('?')[0];
  }
  res.app.locals.baseUrl = baseUrl = `${req.protocol}://${req.get('host')}`;
  res.app.locals.adminBaseUrl = `${baseUrl}/admin/`;
  // res.app.locals.userPermissions = req.session.userPermissions ?? []
  //req.app.locals.userPermissions = req.session?.user?.userPermissions ?? []
  global.authUser = req.session?.user ?? {}
  res.app.locals.cookieMaxAge = req.session.cookie.maxAge;
  next();
});
;
// add localization here
//const i18next = require('i18next');
app.param('locale', function (req, res, next, id) {
    res.locals.locale = id;
  });
// const i18n = require('./modules/i18n-express');
// app.use(i18n({
//   translationsPath: path.join(import.meta.dirname, 'resources/locales'), // <--- use here. Specify translations files path.
//   siteLangs: ["en","fr", "mr"],
//   textsVarName: 'translation',
//   paramLangName: 'lang'
// }));
app.locals.utils = helper;
app.locals.aclHelper = aclHelper;
app.locals.routes = Routes;
app.set('views', import.meta.dirname + '/views')
app.set('view engine', 'ejs');
//Register your routes
app.use('/', siteRouter);
app.locals.errorMessage = '';
app.locals.successMessage = '';
app.use('/api/auth/', authRouter);

// app.use('/admin/', requiresAuthentication, adminRouter);
app.use('/api/usr/', requiresJWTAuthentication, adminApiRouter);
// app.locals.ADMINURL = 
//error handling
function logErrors (err, req, res, next) {
  console.error(err.stack)
  next(err)
}
function errorHandler (err, req, res, next) {
  if(req.xhr){
  } else {
    console.error("Error", err.message, err);
    return res.status(500).json({ message: 'Something went wrong!'});
  }
}
app.use(logErrors)
app.use(errorHandler)
export default app;