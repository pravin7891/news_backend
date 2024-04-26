const userService = require('../../models/users.repository');
const bcrypt = require('bcrypt');

exports.loginViewHandler = async(req,res) => {
    try {
        let data={
            // error: req.session?.error ?? "",
            // success: req.session?.success ?? "",
            title: `Login to ${process.env.APP_NAME}`
        }
        res.render('admin/login', data);
        res.app.locals.errorMessage = '';
        res.app.locals.successMessage = '';
    } catch (error) {
        next(error); 
    }
} 
exports.loginHandler = async(req,res, next) => {
    try {
        const user = await userService.getUserByEmail(req.body.email);
        if(user){
            const isValid = await bcrypt.compare(req.body.password, user.password);
            if(!isValid){
                res.app.locals.errorMessage = 'Incorrect username or password';
                return res.redirect('/auth/slk/secure/login');
            }
            const { password, ...rest } = user.dataValues;
            //delete user.password;
            const userPermissions1 = await userService.getUserACLPermissions(req.body.email);
            let perms = []
            userPermissions1.roles.forEach((role) => {
                perms = [ ...perms, ...role.permissions];
            })
            const userPermissions = perms.map(p => p.name);
            const roles = userPermissions1.roles.map(r => r.name)
            req.session.user = { ...rest, userPermissions, roles }
            // req.session.userPermissions = perms;
            return res.redirect('/admin/dashboard');
        } else {
            res.app.locals.errorMessage = 'Incorrect username or password';
            return res.redirect('/auth/slk/secure/login');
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