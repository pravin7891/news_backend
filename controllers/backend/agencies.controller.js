const aclService = require('../../models/acl.repository');

export const agenciesListViewHandler = async(req, res, next) => {
    try {
        if(await aclService.checkPermission(req.session.user.id, 'manage_agencies')){
            res.render('admin/agencies/agencies-list', { title: `${req.i18n_texts.admin.profile}`})
        } else {
            res.render('admin/unauthorized', { title: `No Access`})
        }
    } catch (error) {
        next(error); 
    }
} 