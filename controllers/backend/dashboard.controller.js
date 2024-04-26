const userService = require('../../models/users.repository');

exports.userHomeViewHandler = async(req, res, next) => {
    try {
        // console.log('User session: ', req.session);
        // console.log('req.app.locals: ', req.app.locals);
        res.render('admin/userhome', { title: `User Home ${process.env.APP_NAME}`})
    } catch (error) {
        next(error); 
    }
} 
exports.accountProfileViewHandler = async(req, res, next) => {
    try {
        // console.log('User session: ', req.session);
        // console.log('req.app.locals: ', req.app.locals);
        res.render('admin/account-profile', { title: `Account Profile ${process.env.APP_NAME}`}, {
            async: true,
        })
    } catch (error) {
        next(error); 
    }
} 
exports.logoutHandler = (req, res, next) => {
    req.session.destroy(function(err) {
        console.log('Destroyed session')
     })
    res.redirect('/');
}