/**
 * Handle API for Backend for Reports module
 */
const { getAll, createCategory, bulkDeleteByIds } = require('../../../models/categories.repository');
const {storeCategoryFormValidation} = require('../../../validations/admin/category.validation')
const getAllCategories = async (req,res,next) => {
    try {
        const {list} = await getAll();
        return res.status(200).json({
            status: 1,
            data: {
                list,
                links: []
            }
        })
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
module.exports = {
    getAllCategories, storeCategory, applyBulkActionsCategories
}