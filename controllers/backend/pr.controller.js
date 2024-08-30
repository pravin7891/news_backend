const prService = require('../../models/pr.repository');

export const listViewHandler = async(req, res, next) => {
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
export const addViewHandler = (req, res, next) => {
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
export const editViewHandler = async (req, res, next) => {
    try {
        const pr = await prService.getPressrelease(req.query.id, true); // second param whether to include image
        const pressrelease = { ...pr.dataValues } 
        pressrelease.featured_image = pr.files.length > 0 ? pr.files[0].path : "";
        res.render('admin/pr/edit', { title: `Edit Press Release`, pr: pressrelease})
    } catch (error) {
        next(error); 
    }
}