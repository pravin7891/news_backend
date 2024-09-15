import { Request, Response, NextFunction } from 'express';
import {getAllUsers, storeUser, bulkDeleteByIds} from '#repos/users.repository';
import { assignRolesToUser } from '#repos/acl.repository';

import { storeUserFormValidation } from '../../../validations/admin/users.validation';
import { successWithData, successWithNoData, successWithPagination } from '#utils';
import { HTTP_STATUS } from '../../../constants';
type PagingResult = {
    list?: Array<any>; 
    totalCount?: number;
  }
  
interface RequestParams {}

interface ResponseBody {}

interface RequestBody {}

interface RequestQuery {
    s: string; 
    page: number; 
    perPage: number; 
    sortBy: string | undefined; 
    sortOn:string | undefined;
}
export const getUsers = async (req: Request<RequestParams, ResponseBody, RequestBody, RequestQuery>, res: Response, next: NextFunction) => {
    try {
        const { s="", page=1, perPage = 15, sortBy, sortOn }: RequestQuery = req.query;

        const { list, totalCount }: PagingResult = await getAllUsers(s, page, perPage, sortOn, sortBy);
        const totalPages: number = Math.ceil(totalCount / perPage);
         
        return res.status(HTTP_STATUS.OK).json(successWithPagination(list, totalCount, totalPages, page, perPage ))
    } catch (error) {
        next(error);
    }
} 
/**
 * Create User
 */
export const createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // const { isValid, errors } = storeUserFormValidation(req.body);
        // if(!isValid){
        //     return res.status(HTTP_STATUS.BAD_REQUEST).json({ 
        //         errors,
        //         status: 0 
        //     }) 
        // }
        const user = await storeUser({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            password: req.body.password,
        });
        await assignRolesToUser(user.id, [1]);
        return res.status(HTTP_STATUS.OK).json(successWithNoData())
    } catch (error) {
        next(error);
    }
} 

export const applyBulkActionsUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {chkrow, action} = req.body;
        switch (action) {
            case 'delete':
                    await bulkDeleteByIds(chkrow);
                break;            
            default:
                break;
        }
        return res.status(200).json(successWithNoData()) 
    } catch (error) {
        next(error); 
    }
}