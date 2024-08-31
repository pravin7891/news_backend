/**
 * Handle API for Backend for Reports module
 */
import { getAll, createCategory, bulkDeleteByIds } from '../../../models/categories.repository';
import {storeCategoryFormValidation} from '../../../validations/admin/category.validation';
import { HTTP_STATUS } from '../../../constants';
import { checkPermission, checkRole } from '../../../models/acl.repository';
import { successWithData, successWithPagination } from '../../../utils/responses';
const getAllCategories = async (req,res,next) => {
    try {
        if(await checkPermission(req.user.id, 'manage_categories')){
        }
        const {list} = await getAll();
        return res.status(HTTP_STATUS.OK).json(successWithData(list));
    } catch (error) {
        console.error(error);
        next(error)
    }
}
const storeCategory = async (req, res, next) => {
    try {
        const { name, slug, description } = req.body
               
        const {isValid, errors} = storeCategoryFormValidation(req.body);
        if (!isValid) {
            return res.status(400).json({
                status: 400,
                errors
            });
        }        
        await createCategory({ name, slug, description });
        return res.status(200).json({
            status: 200,
            data: {}
        })
    } catch (error) {
        console.error(error);
       next(error);
    }
}

const applyBulkActionsCategories = async (req, res, next) => {
    try {
        const {chkrow, action} = req.body;
        switch (action) {
            case 'delete':
                    await bulkDeleteByIds(chkrow);
                break;            
            default:
                break;
        }
        return res.status(200).json({ status: 1 }) 
    } catch (error) {
        console.error(error);
        next(error); 
    }
}
export  {
    getAllCategories, storeCategory, applyBulkActionsCategories
}