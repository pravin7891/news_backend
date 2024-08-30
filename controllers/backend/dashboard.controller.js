const userService = require('../../models/users.repository');

export const userHomeViewHandler = async(req, res, next) => {
    try {
        // console.log('User session: ', req.session);
        // console.log('req.app.locals: ', req.app.locals);
        res.render('admin/userhome', { title: `User Home ${process.env.APP_NAME}`})
    } catch (error) {
        next(error); 
    }
} 
export const accountProfileViewHandler = async(req, res, next) => {
    try {
        res.render('admin/account-profile', { title: `Account Profile ${process.env.APP_NAME}`})
    } catch (error) {
        next(error); 
    }
} 
export const logoutHandler = (req, res, next) => {
    req.session.destroy(function(err) {
        console.log('Destroyed session')
     })
    res.redirect('/');
}