const prService = require('../../services/pr.service');

exports.listViewHandler = async(req, res, next) => {
    try {
        res.render('admin/pr/list', { title: `Manage Press Releases`})
    } catch (error) {
        next(error); 
    }
} 

/**
 * Add Pressrelease view page handler
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 */
exports.addViewHandler = (req, res, next) => {
    try {
        res.render('admin/pr/add', { title: `Add Press Release`})
    } catch (error) {
        next(error); 
    }
}
/**
 * Edit Pressrelease view page handler
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 */
exports.editViewHandler = async (req, res, next) => {
    try {
        const report = await prService.getPressrelease(req.query.id);
        res.render('admin/pr/edit', { title: `Edit Press Release`, report})
    } catch (error) {
        next(error); 
    }
}