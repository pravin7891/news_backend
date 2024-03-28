const userService = require('../../services/users.service');

exports.categoriesListViewHandler = async(req, res, next) => {
    try {
        res.render('admin/categories-list', { title: `Manage Categories`})
    } catch (error) {
        next(error); 
    }
} 