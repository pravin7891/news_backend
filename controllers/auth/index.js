const userService = require('../../services/users.service');
const bcrypt = require('bcrypt');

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
exports.loginHandler = async(req,res, next) => {
    try {
        const user = await userService.getUserByEmail(req.body.email);
        if(user){
            const isValid = await bcrypt.compare(req.body.password, user.password);
            console.log('isValid: ', isValid);
            if(!isValid){
                req.session.error = 'Incorrect username or password';
                return res.redirect('/auth/slk/secure/login');
            }
            delete user.password;
            req.session.user = user
            return res.redirect('/admin/dashboard');
        } else {
            req.session.error = 'Incorrect username or password';
            return res.redirect('/auth/slk/secure/login');
        }
    } catch (error) {
        console.log('ERrr: ', error);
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