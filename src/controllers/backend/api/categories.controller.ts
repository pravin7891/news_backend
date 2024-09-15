/**
 * Handle API for Backend for Reports module
 */
import { Request, Response, NextFunction } from 'express';
import * as categoryRepo from '#repos/categories.repository';
import { HTTP_STATUS } from '@constants';
import { successWithData, successWithNoData, successWithPagination } from '#utils';
import { CategoryDTO } from '@dtos';

export const getAllCategories = async (req: Request, res: Response, next:NextFunction) => {
    try {
        const {list} = await categoryRepo.getAll();
        return res.status(HTTP_STATUS.OK).json(successWithData(list));
    } catch (error) {
        next(error)
    }
}

export const storeCategory = async (req: Request, res: Response, next:NextFunction) => {
    try {
        const { name, slug, description } = req.body
              
        await categoryRepo.createCategory({ name, slug, description });
        return res.status(HTTP_STATUS.OK).json(successWithNoData())
    } catch (error) {
       next(error);
    }
}
export const updateCategory = async (req: Request, res: Response, next:NextFunction) => {
    try {
        const updateObj: CategoryDTO = {}
        if(req.body?.name) {updateObj.name = req.body?.name}
        if(req.body?.slug) {updateObj.slug = req.body?.slug}
        if(req.body?.description) {updateObj.description = req.body?.description}
        
        await categoryRepo.update(Number(req.params.id), updateObj);
        // with instace, await categoryRepo.updateWithInstance(cat, updateObj);
        return res.status(HTTP_STATUS.OK).json(successWithNoData())
    } catch (error) {
       next(error);
    }
}

export const applyBulkActionsCategories = async (req: Request, res: Response, next:NextFunction) => {
    try {
        const {chkrow, action} = req.body;
        switch (action) {
            case 'delete':
                    await categoryRepo.bulkDeleteByIds(chkrow);
                break;            
            default:
                break;
        }
        return res.status(HTTP_STATUS.OK).json(successWithNoData()) 
    } catch (error) {
        next(error); 
    }
}