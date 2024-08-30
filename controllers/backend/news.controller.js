const newsService = require('../../models/news.repository');

export const listViewHandler = async(req, res, next) => {
    try {
        res.render('admin/news/list', { title: `Manage News`})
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
        res.render('admin/news/add', { title: `Add News`})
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
        const nObj = await newsService.getNews(req.query.id, true); // second param whether to include image
        const news = { ...nObj.dataValues } 
        news.featured_image = nObj.files.length > 0 ? nObj.files[0].path : "";
        res.render('admin/news/edit', { title: `Edit News`, data: news})
    } catch (error) {
        next(error); 
    }
}