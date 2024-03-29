/**
 * Handle API for Backend for Reports module
 */
const { getAllRoles, getAllPermissions, createRole, createPermission } = require('../../../services/acl.service');
const {storeCategoryFormValidation} = require('../../../validations/admin/category.validation')
const getRoles = async (req,res,next) => {
    try {
        const {list} = await getAllRoles();
        return res.status(200).json({
            status: 1,
            data: {
                list,
                links: []
            }
        })
    } catch (error) {
        next(error)
    }
}
const getPermissions = async (req,res,next) => {
    try {
        const {list} = await getAllPermissions();
        return res.status(200).json({
            status: 1,
            data: {
                list,
                links: []
            }
        })
    } catch (error) {
        next(error)
    }
}
const storeRole = async (req, res, next) => {
    try {
        const { name, description } = req.body
               
        const {isValid, errors} = storeRoleFormValidation(req.body);
        if (!isValid) {
            return res.status(400).json({
                status: 400,
                errors
            });
        }        
        await createRole({ name, description });
        return res.status(200).json({
            status: 200,
            data: {}
        })
    } catch (error) {
       next(error);
    }
}
const storePermission = async (req, res, next) => {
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
        return res.status(200).json({
            status: 200,
            data: {}
        })
    } catch (error) {
       next(error);
    }
}
module.exports = {
    getRoles, getPermissions, storeRole, storePermission
}