import { HTTP_STATUS } from "../constants/index";
import { errorUnAuthorized } from "../utils/responses";
import { checkPermission, checkRole } from "#repos/acl.repository";

 export const permissionCheck = (permission) => {
    return async (req, res, next) => {
    const ifAllow = await checkPermission(req.user.id, permission);
    console.log("permission",req.user.id,  ifAllow);
    return next();
    }
}