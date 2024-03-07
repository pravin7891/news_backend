const express = require('express');
const authRouter = express.Router();
const {loginViewHandler, loginHandler, forgotPasswordViewHandler, resetPasswordHandler} = require('../controllers/auth');
authRouter.route('/slk/secure/login')
          .get(loginViewHandler)
          .post(loginHandler);
authRouter.get('/forgot-password', forgotPasswordViewHandler);
authRouter.post('/reset-password', resetPasswordHandler);

module.exports = authRouter;