import { Request, Response, NextFunction } from "express";
import { BadRequestException, NotFoundException, ServerException, UnauhtorizedException } from "../common/customExceptions";
import { errorInternalServer, errorUnAuthorized, errorWithValidation } from "../utils";
import { HTTP_STATUS } from "../constants";

export const errorHandler = async (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log("Error Handler: ", err.message, );
    if (err instanceof BadRequestException) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json(errorWithValidation(err.message));
    }
    if (err instanceof NotFoundException) {
        return res.status(HTTP_STATUS.NOT_FOUND).json(errorWithValidation(err.message));
    }
    if (err instanceof UnauhtorizedException) {
        return res.status(HTTP_STATUS.UNAUTHORIZED).json(errorUnAuthorized(err.message));
    }
    if (err instanceof ServerException) {
        return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(errorInternalServer(err.message));
    }
    console.log("Unhandled exception: ", err);
    return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: 'Something went wrong!'});
}