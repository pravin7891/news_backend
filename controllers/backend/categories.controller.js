import { checkPermission } from "../../models/acl.repository.js";

export const categoriesListViewHandler = async(req, res, next) => {
    try {
        if(await aclService.checkPermission(req.session.user.id, 'manage_categories')){
            res.render('admin/categories-list', { title: `${req.i18n_texts.admin.profile}`})
        } else {
            res.render('admin/unauthorized', { title: `No Access`})
        }
    } catch (error) {
        next(error); 
    }
} 