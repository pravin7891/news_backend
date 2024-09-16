"use strict"

import express from "express";
import { getRoles, storeRole, storePermission, getPermissions, assignPermissionsToRoles, applyBulkActions, assignRolesToUsers } from '@controllersBackendApi/acl.controller';
import { CreatePermissionDto, CreateRoleDto } from '../dto/acl.dto';
import { IsAdmin } from '../middlewares/rbac.middleware.js';
import multer from 'multer';
const upload = multer({ dest: './uploads' })
import DtoValidate from "../middlewares/dtoValidation.middleware.js";

const aclRouter = express.Router({ mergeParams: true });
aclRouter.use(IsAdmin);
// aclRouter.route('/acl/bulkActions').put(applyBulkActionsAcl);
aclRouter.route('/assign-permissions')
                .post(assignPermissionsToRoles);
aclRouter.route('/assign-roles')
                .post(assignRolesToUsers);
aclRouter.route('/roles')
                .get(getRoles)
                .post(DtoValidate(CreateRoleDto), storeRole);
aclRouter.route('/permissions')
                .get(getPermissions);
                // .post(DtoValidate(CreatePermissionDto), storePermission);
export default aclRouter;