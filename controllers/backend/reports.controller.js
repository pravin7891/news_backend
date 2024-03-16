const userService = require('../../services/users.service');

exports.listViewHandler = async(req, res, next) => {
    try {
        res.render('admin/reports/list', { title: `Manage Reports`})
    } catch (error) {
        next(error); 
    }
} 

/**
 * Add Report view page handler
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 */
exports.addViewHandler = (req, res, next) => {
    try {
        res.render('admin/reports/add', { title: `Add Report`})
    } catch (error) {
        next(error); 
    }
}
/**
 * Edit Report view page handler
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 */
exports.editViewHandler = (req, res, next) => {
    try {
        res.render('admin/reports/add', { title: `Add Report`})
    } catch (error) {
        next(error); 
    }
}