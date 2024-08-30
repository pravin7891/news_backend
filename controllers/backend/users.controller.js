const reportService = require('../../models/reports.repository');

export const usersViewHandler = async(req, res, next) => {
    try {
        res.render('admin/users/users-list', { title: `Manage Users`})
    } catch (error) {
        next(error); 
    }
} 