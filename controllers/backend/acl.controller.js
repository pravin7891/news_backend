const reportService = require('../../models/reports.repository');

export const aclViewHandler = async(req, res, next) => {
    try {
        const { manage, acl, ...rest} = req.i18n_texts.admin;
        res.render('admin/acl', { title: `${manage} ${acl}`})
    } catch (error) {
        next(error); 
    }
} 