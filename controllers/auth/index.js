const userService = require('../../services/users.service');

exports.loginViewHandler = async(req,res) => {
    try {
        let data={
            error: req.session?.error ?? "",
            success: req.session?.success ?? "",
            title: `Login to ${process.env.APP_NAME}`
        }
        res.render('admin/login', data);
        delete req.session?.error;
        delete res.session?.success;
    } catch (error) {
        next(error); 
    }
} 
exports.loginHandler = async(req,res) => {
    try {
        
        const user = await userService.getUserByEmail(req.body.email);
        console.log('body user: ', user);
        if(user){
            req.session.user = user
            res.redirect('/admin/dashboard');
        } else {
            req.session.error = 'Incorrect username or password';
            res.redirect('/auth/slk/secure/login');
        }
    } catch (error) {
        next(error); 
    }
} 
exports.forgotPasswordViewHandler = async(req,res) => {
    try {
        res.render('admin/login', { title: `Login to ${process.env.APP_NAME}`})
    } catch (error) {
        next(error); 
    }
} 
exports.resetPasswordHandler = async(req,res) => {
    try {
        res.render('admin/login', { title: `Login to ${process.env.APP_NAME}`})
    } catch (error) {
        next(error); 
    }
} 