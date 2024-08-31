"use strict"
import express from "express";
const authRouter = express.Router();
import { 
    loginHandler, requestResetPassword, resetPasswordHandler
    } from "../controllers/auth/index.js";

authRouter.route('/login')
          .post(loginHandler);
authRouter.post('/request-password-reset', requestResetPassword);
authRouter.post('/reset-password', resetPasswordHandler);

export default authRouter;