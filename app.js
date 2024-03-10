const express = require('express');
const siteRouter = require('./routes/site');
const adminRouter = require('./routes/admin');
const adminApiRouter = require('./routes/api.admin');
const authRouter = require('./routes/auth');
const app = express();
require('dotenv').config();
const helper = require('./resources/utils');
const {staticRoutes} = require('./routes/customRoutes');

const session = require('express-session');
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
app.use(session({
  secret: 'hfs@3fg5ikhdFvbhjFGb',  // a secret string used to sign the session ID cookie
  resave: false,  // don't save session if unmodified
  saveUninitialized: false,  // don't create session until something stored
  cookie: { maxAge: 60000 }
}));
//expose url to view
app.use ((req, res, next) => {
  res.locals.originalUrl = req.originalUrl;
  res.locals.host = req.get('host');
  res.locals.baseUrl = req.baseUrl;
  next();
});
// add localization here
//const i18next = require('i18next');
app.param('locale', function (req, res, next, id) {
    // try to get the user details from the User model and attach it to the request object
    req.locale = id;

  })
// app.use(function(req, res, next){
//     var match = req.url.match(/^\/([A-Z]{2})([\/\?].*)?$/i);
//     if (match){
//         req.lang = match[1];
//         req.url = match[2] || '/';
//     }
//     next();
// });
app.locals.utils = helper;
app.locals.routes = staticRoutes;
app.set('views', __dirname + '/views')
app.set('view engine', 'ejs');

//Register your routes
app.use('/', siteRouter);
app.use('/auth/',requiresNoAuthentication, authRouter);
app.use('/admin/', requiresAuthentication, adminRouter);
app.use('/api/', requiresAuthentication, adminApiRouter);
//error handling
function logErrors (err, req, res, next) {
  console.error(err.stack)
  next(err)
}
function errorHandler (err, req, res, next) {
  res.status(500)
  res.render('error', { error: err })
}
app.use(logErrors)
app.use(errorHandler)
module.exports = app;