"use strict"

import express from "express";
import { getAllNews, addNews, getNews, updateNews } from "@controllersBackendApi/news.controller"
import { CreateNewsDto, PatchNewsDto } from '@dtos';
import { permissionCheck } from '../../middlewares/rbac.middleware.js';
import multer from 'multer';
const upload = multer({ dest: './uploads' })
import DtoValidate from "../../middlewares/dtoValidation.middleware.js";

const mCRouter = express.Router({ mergeParams: true });
//News
mCRouter.route('/')
                .get(getAllNews)
                 .post(permissionCheck('create_category'),upload.single('featuredImage'), DtoValidate(CreateNewsDto), addNews);
mCRouter.route('/:id').get(getNews)
                .post(upload.single('featuredImage'), DtoValidate(PatchNewsDto), updateNews);


export default mCRouter;