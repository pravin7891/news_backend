"use strict"

import express from "express";
import { getAll, add, getOne, update } from "@controllersBackendApi/agencies.controller"
import { CreateNewsDto, PatchNewsDto } from '@dtos';
import { IsAdmin, permissionCheck } from '../../middlewares/rbac.middleware.js';
import multer from 'multer';
const upload = multer({ dest: './uploads' })
import DtoValidate from "../../middlewares/dtoValidation.middleware.js";
import { attachResource } from "../../middlewares/index.js";
import { CreateAgencyDto, UpdateAgencyDto } from "../../dto/agencies.dto.js";

const agenciesRouter = express.Router({ mergeParams: true });
//Agencies
// add middleware using .all(IsAdmin)
agenciesRouter.use(IsAdmin);
agenciesRouter.param('agencyId', attachResource('agency'));
agenciesRouter.route('/') 
                .get(getAll)
                .post(upload.single('agencyLogo'), DtoValidate(CreateAgencyDto), add);

agenciesRouter.route('/:agencyId').get(getOne)
                .post(upload.single('featuredImage'), DtoValidate(UpdateAgencyDto), update);


export default agenciesRouter;