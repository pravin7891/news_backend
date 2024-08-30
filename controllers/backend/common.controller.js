//const prService = require('../../models/pr.repository');

export const viewAssetsHandler = async(req, res, next) => {
    try {
        console.log('req.translation,', req.session.user);
        const { manage, uploads, ...rest} = req.i18n_texts.admin;
        res.render('admin/uploads', { title: `${manage} ${uploads}`})
    } catch (error) {
        next(error); 
    }
} 