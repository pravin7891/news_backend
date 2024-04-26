const {getAllUsers, storeUser, bulkDeleteByIds} = require('../../../models/users.repository');
const { assignRolesToUser } = require('../../../models/acl.repository');

const { storeUserFormValidation } = require('../../../validations/admin/users.validation')

const getUsers = async (req, res, next) => {
    try {
        const list = await getAllUsers();

        return res.status(200).json({ 
            data: {
                list
            },
            status: 1 
        })
    } catch (error) {
        next(error);
    }
} 
/**
 * Create User
 */
const createUser = async (req, res, next) => {
    try {
        const { isValid, errors } = storeUserFormValidation(req.body);
        if(!isValid){
            return res.status(400).json({ 
                errors,
                status: 0 
            }) 
        }
        const user = await storeUser({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            password: req.body.password,
        });
        await assignRolesToUser(user.id, req.body.roles);
        return res.status(200).json({ 
            data: {
                user
            },
            status: 1 
        })
    } catch (error) {
        next(error);
    }
} 

const applyBulkActionsUsers = async (req, res, next) => {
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
        next(error); 
    }
}
module.exports = {
    getUsers, createUser, applyBulkActionsUsers
}