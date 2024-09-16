import { HTTP_STATUS } from "../constants/index";
import { errorUnAuthorized } from "../utils/responses";
import { checkPermission, checkRole } from "#repos/acl.repository";
import { RequestHandler, Request, Response, NextFunction } from "express";
import { includesAny } from "#utils";

 export const permissionCheck = (permission: string): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const ifAllow = await checkPermission(req.user.id, permission);
        console.log("permission",req.user.id);
        if(ifAllow) { return next()}
        return res.status(HTTP_STATUS.UNAUTHORIZED).json(errorUnAuthorized());
    }
}

export const IsAdmin = async (req: Request, res: Response, next: NextFunction) => {
        const ifAllow = includesAny(req.user?.roles, ['admin', 'Admin']);
        console.log("USR ROLES: ",ifAllow, req.user?.roles)
        if(ifAllow) { return next()}
        return res.status(HTTP_STATUS.UNAUTHORIZED).json(errorUnAuthorized("you dont have required access"));
    }