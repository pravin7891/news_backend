const express = require('express');
const app = express();
const siteRouter = require('./routes/site');
const adminRouter = require('./routes/admin');
const adminApiRouter = require('./routes/api.admin');
const authRouter = require('./routes/auth');
require('dotenv').config();
const helper = require('./resources/utils');
const {staticRoutes} = require('./routes/customRoutes');
const path = require('path');
const session = require('express-session');
var SequelizeStore = require("connect-session-sequelize")(session.Store);
const { createLogger, format, transports } = require('winston');
const {combine, printf, timestamp, metadata} = format;
//initialize Database
const {sequelize} = require('./models');
(async function(){
  try {
  await sequelize.authenticate();
  console.log('Database Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
})();

const { requiresAuthentication, requiresNoAuthentication } = require('./middlewares')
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

app.locals.logger = createLogger({
  format: combine(timestamp(),loggerFormat),
  transports: [
    new transports.Console({
      level: 'info'
    })
  ]
})
//app.use(express.static('public'));
app.use('/static/', express.static( __dirname + '/public/static' ));
app.use('/assets/', express.static( __dirname + '/public/assets' ));

app.use(express.urlencoded({ extended: true }));
const seqSessionStore = new SequelizeStore({
  db: sequelize,
});
app.use(session({
  secret: 'hfs@3fg5ikhdFvbhjFGb',  // a secret string used to sign the session ID cookie
  store: seqSessionStore,
  resave: false,  // don't save session if unmodified
  saveUninitialized: false,  // don't create session until something stored
  cookie: { maxAge: 600000 }
}));
seqSessionStore.sync(); 
//expose url to view
app.use ((req, res, next) => {
  res.app.locals.originalUrl = req.originalUrl;
  res.app.locals.urlSegments = req.originalUrl.replace(/^\/+|\/+$/g, '');
  res.app.locals.baseUrl = `${req.get('host')}`;
  res.app.locals.adminBaseUrl = `${req.get('host')}/admin/`;
  //set locale
  if(res.locals?.locale !== undefined){ next();}
  else if(req.query?.lang !== undefined){
    res.locals.locale = req.query.lang;
  } else {res.locals.locale = 'en';}
  console.log('LOCALE3: ', res.locals?.locale)
  next();
});
// add localization here
//const i18next = require('i18next');
app.param('locale', function (req, res, next, id) {
    res.locals.locale = id;
  });
const i18n = require('./modules/i18n-express');
app.use(i18n({
  translationsPath: path.join(__dirname, 'resources/locales'), // <--- use here. Specify translations files path.
  siteLangs: ["en","fr"],
  textsVarName: 'translation',
  paramLangName: 'lang1'
}));
app.locals.utils = helper;
app.locals.routes = staticRoutes;
app.set('views', __dirname + '/views')
app.set('view engine', 'ejs');

//Register your routes
app.use('/', siteRouter);

app.use('/auth/',requiresNoAuthentication, authRouter);

app.use('/admin/', requiresAuthentication, adminRouter);
app.use('/ausr/api/', requiresAuthentication, adminApiRouter);
// app.locals.ADMINURL = 
//error handling
function logErrors (err, req, res, next) {
  console.error(err.stack)
  next(err)
}
function errorHandler (err, req, res, next) {
  //res.status(500);
  res.write(JSON.stringify(err)  )
  //res.render('error', { error: err })
}
app.use(logErrors)
app.use(errorHandler)
module.exports = app;