/**
 * Handle API for Backend for Reports module
 */
const { getAllRoles, getAllPermissions, createRole, createPermission, bulkDeleteByIds, assignPermissionsToRole } = require('../../../models/acl.repository');
const {storeRoleFormValidation, storePermissionFormValidation} = require('../../../validations/admin/acl.validation')
const getRoles = async (req,res,next) => {
    try {
        const {list} = await getAllRoles();
        newList = [ ...list ];
        newList.forEach(r => {
            r.permissions.map(e => e.name);
        });
        return res.status(200).json({
            status: 1,
            data: {
                list: newList,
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
/**
 * Apply bulk actions ACL
 */
const applyBulkActions = async (req,res,next) => {
    try {
        const {chkrow, action, resource} = req.body;
        switch (action) {
            case 'delete':
                    await bulkDeleteByIds(chkrow, resource);
                break;           
            default:
                break;
        }
        return res.status(200).json({ status: 1 })
    } catch (error) {
       next(error);
    }
}
/**
 * Apply bulk actions ACL
 */
const assignPermissionsToRoles = async (req,res,next) => {
    try {
       ;
        console.log('body: ',  req.body);
        for (const key in req.body) {
            const keyArray = key.split('_');
            if(keyArray.length == 2){
                console.log('keyArray', keyArray[1], req.body[key] )
                const permsArray = typeof req.body[key] == 'string' ? [req.body[key]] : req.body[key];
                assignPermissionsToRole(keyArray[1], permsArray)
            }
        }
        return res.status(200).json({ status: 1 })
    } catch (error) {
       next(error);
    }
}

module.exports = {
    getRoles, getPermissions, storeRole, storePermission, applyBulkActions, assignPermissionsToRoles
}