import { HTTP_STATUS } from '../../../constants/index.js';
import { getUserProfile as getUsrProfile, update, updateWithInstance } from '#repos/users.repository.js';
import * as authService from '../../../services/auth.service.js';
import { errorUnAuthorized, successWithData, successWithNoData } from '../../../utils/responses.js';
import { getCurrentDT } from '#utils';
import { Request, Response, NextFunction } from 'express';
export const getProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const profile = await getUsrProfile(req?.user?.id);
        console.log("DT: ", getCurrentDT()); 
        return res.status(HTTP_STATUS.OK).json(successWithData(profile))
    } catch (error) {
        next(error);
    }
} 

export const getUserProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const profile = await getUsrProfile(req?.params?.id);
        console.log("DT: ", getCurrentDT()); 
        return res.status(HTTP_STATUS.OK).json(successWithData(profile))
    } catch (error) {
        next(error);
    }
} 
export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const profile = await getUsrProfile(req?.user?.id);
        console.log("DT: ", getCurrentDT());
        await update(profile, { ...req.body}) 
        return res.status(HTTP_STATUS.OK).json(successWithData(profile))
    } catch (error) {
        next(error);
    }
} 
export const updateUserProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log("UPDATEPOF: ", req?.params?.id, req.body);

        //const profile = await getUsrProfile(req?.params?.id);
        await update(req?.params?.id, { ...req.body})
        return res.status(HTTP_STATUS.OK).json(successWithData({}))
    } catch (error) {
        next(error);
    }
} 

export const logoutUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log(req.user)
        const { loginhistory } = req.user;
        if(!loginhistory || typeof loginhistory != "number"){
            return res.status(HTTP_STATUS.UNAUTHORIZED).json(errorUnAuthorized());
        }
        await authService.userSessionLogout(loginhistory);

        return res.status(HTTP_STATUS.OK).json(successWithNoData());
    } catch (error) {
        next(error);
    }
} 