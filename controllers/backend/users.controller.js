const reportService = require('../../services/reports.service');

exports.usersViewHandler = async(req, res, next) => {
    try {
        res.render('admin/users/users-list', { title: `Manage Users`})
    } catch (error) {
        next(error); 
    }
} 