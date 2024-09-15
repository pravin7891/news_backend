import { HTTP_STATUS } from "../constants/index";
import { errorUnAuthorized } from "../utils/responses";
import { checkPermission, checkRole } from "#repos/acl.repository";
import { RequestHandler, Request, Response, NextFunction } from "express";

 export const permissionCheck = (permission: string): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const ifAllow = await checkPermission(req.user.id, permission);
        console.log("permission",req.user.id);
        if(ifAllow) { return next()}
        return res.status(HTTP_STATUS.UNAUTHORIZED).json(errorUnAuthorized());
    }
}