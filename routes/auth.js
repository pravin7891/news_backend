"use strict"
import express from "express";
const authRouter = express.Router();
import { 
    loginHandler, 
    } from "../controllers/auth/index.js";

authRouter.route('/login')
          .post(loginHandler);
// authRouter.get('/forgot-password', forgotPasswordViewHandler);
// authRouter.post('/reset-password', resetPasswordHandler);

export default authRouter;