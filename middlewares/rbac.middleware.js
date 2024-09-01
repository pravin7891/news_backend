import { HTTP_STATUS } from "../constants/index.js";
import { errorUnAuthorized } from "../utils/responses.js";
import { checkPermission, checkRole } from "../models/acl.repository.js";

 export const permissionCheck = (permission) => {
    return async (req, res, next) => {
    const ifAllow = await checkPermission(req.user.id, permission);
    console.log("permission",req.user.id,  ifAllow);
    return next();
    }
}