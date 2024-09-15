import { logger } from "@services";
import { Request, Response, NextFunction } from "express";

export const logIncomingReq = (req: Request, res: Response, next: NextFunction) => {
    logger.debug(`Method: ${req.method}, Path: ${req.originalUrl}`);
    return next();
}