const reportService = require('../../services/reports.service');

exports.aclViewHandler = async(req, res, next) => {
    try {
        res.render('admin/acl', { title: `Manage ACL`})
    } catch (error) {
        next(error); 
    }
} 