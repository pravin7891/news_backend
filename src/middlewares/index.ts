import { validateJWT } from "../utils/auth";
import { HTTP_STATUS } from "../constants/index";
import { errorNotFound, errorUnAuthorized } from "../utils/responses";
import * as lhRepo from "#repos/loginhistory.repository";
import { Request, Response, NextFunction, RequestHandler } from "express";
import { getNews } from "#repos/news.repository";
import { findOne } from "#repos/agencies.repository";

export const requiresBasicAuthentication = (req: Request, res: Response, next: NextFunction) => {
    if(!req.xhr){
        return res.status(401).json({
            message: "Unauthorized."
        });
    }
    const authHeader = req.headers.authorization;
  
    if (authHeader) {
      const token = authHeader.split(' ')[1]; // Bearer <token>
      
      const payload: any = validateJWT(token);
      if (!payload) {
        return res.status(HTTP_STATUS.UNAUTHORIZED).json(errorUnAuthorized('Token is invalid'));
      } else {
        req.user = { ...payload };
        next();
      }
    } else {
      return res.status(HTTP_STATUS.UNAUTHORIZED).json(errorUnAuthorized('Token is invalid'));
    }
  };

export const requiresJWTAuthentication = async (req: Request, res: Response, next: NextFunction) => {
    
    const authHeader = req.headers.authorization;
  
    if (authHeader) {
      const token = authHeader.split(' ')[1]; // Bearer <token>
      try {
        const payload: any = validateJWT(token);
        if (!payload ) {
          return res.status(HTTP_STATUS.UNAUTHORIZED).json(errorUnAuthorized('Token is invalid'));
        } else {
          const lh = await lhRepo.findByPk(payload.loginhistory);

          // check if lh entry is active or does not exists
          if(!lh || !lh.isActive){
            return res.status(HTTP_STATUS.UNAUTHORIZED).json(errorUnAuthorized('Token is invalid'));
          }
          req.user = { ...payload };
          return next();
        }   
      } catch (error) {
        return res.status(HTTP_STATUS.UNAUTHORIZED).json(errorUnAuthorized('Token is invalid'));
      }
    } else {
      return  res.status(HTTP_STATUS.UNAUTHORIZED).json(errorUnAuthorized('Token is invalid'));
    }
  };


  export const attachResource = (type: string): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction, gid: number) => {
      console.log("GID: ", type, gid);
      let resource: any = null;
      switch (type) {
        case 'agency':
          resource = await findOne(gid)
          break;
        case 'news':
          resource = await getNews(gid)
          break;
        default:
          break;
      }
      if(resource) { 
        req.resource = resource;
        return next();
      }
      return  res.status(HTTP_STATUS.NOT_FOUND).json(errorNotFound());
    }
  }