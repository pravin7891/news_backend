/**
 * Handle API for Backend for Reports module
 */
import { Request, Response, NextFunction } from 'express';
import { getAllRoles, getAllPermissions, createRole, createPermission, bulkDeleteByIds, assignPermissionsToRole, assignRolesToUser } from '#repos/acl.repository';
import { storeRoleFormValidation, storePermissionFormValidation } from '../../../validations/admin/acl.validation';
import { HTTP_STATUS } from '../../../constants';
import { successWithData, successWithNoData } from '#utils';

export const getRoles = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {list} = await getAllRoles();
        const newList = [ ...list ];
        newList.forEach(r => {
            r.permissions.map((e: any) => e.name);
        });
        return res.status(HTTP_STATUS.OK).json(successWithData(newList))
    } catch (error) {
        next(error)
    }
}

export const getPermissions = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {list} = await getAllPermissions();
        return res.status(HTTP_STATUS.OK).json(successWithData(list));
    } catch (error) {
        next(error)
    }
}

export const storeRole = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, description } = req.body
               
        // const {isValid, errors} = storeRoleFormValidation(req.body);
        // if (!isValid) {
        //     return res.status(400).json({
        //         status: 400,
        //         errors
        //     });
        // }        
        await createRole({ name, description });
        return res.status(HTTP_STATUS.OK).json({
            status: 200,
            data: {}
        })
    } catch (error) {
       next(error);
    }
}

export const storePermission = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, description } = req.body
               
        const {isValid, errors} = storePermissionFormValidation(req.body);
        if (!isValid) {
            return res.status(400).json({
                status: 400,
                errors
            });
        }        
        await createPermission({ name, description });
        return res.status(HTTP_STATUS.OK).json({
            status: 200,
            data: {}
        })
    } catch (error) {
       next(error);
    }
}
/**
 * Apply bulk actions ACL
 */
export const applyBulkActions = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {chkrow, action, resource} = req.body;
        switch (action) {
            case 'delete':
                    await bulkDeleteByIds(chkrow, resource);
                break;           
            default:
                break;
        }
        return res.status(HTTP_STATUS.OK).json({ status: 1 })
    } catch (error) {
       next(error);
    }
}
/**
 * Apply bulk actions ACL
 */
export const assignPermissionsToRoles = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // aclInp_3: 8
        // aclInp_3: 5
        // aclInp_1: 5
        // {
        //     "3": []
        //     "5": []
        //     "1": []
        // }

        for (const key in req.body) {
            console.log('key', key )
            // const keyArray = key.split('_');
            // if(keyArray.length == 2){
            //     console.log('keyArray', keyArray[1], req.body[key] )
            //     const permsArray = typeof req.body[key] == 'string' ? [req.body[key]] : req.body[key];
            //     assignPermissionsToRole(keyArray[1], permsArray)
            // }
            assignPermissionsToRole(key, req.body[key])

        }
        // dismiss all active sessions by affected users
        return res.status(HTTP_STATUS.OK).json(successWithNoData())
    } catch (error) {
       next(error);
    }
}

/**
 * Assign Roles to users
 */
export const assignRolesToUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        for (const key in req.body) {
            assignRolesToUser(key, req.body[key])
        }

        // dismiss all active sessions by affected users
        return res.status(HTTP_STATUS.OK).json(successWithNoData())
    } catch (error) {
       next(error);
    }
}