const requiresAuthentication = (req,res,next) => {
    if(req.session.user){
        next();
    }
    else{
        if(req.xhr){
            return res.status(401).json({
                message: "Unauthorized."
            });
        } else {
            res.app.locals.errorMessage = "User session expired! Login again."
            res.redirect('/auth/slk/secure/login');
            }
    }
}

const requiresNoAuthentication = (req,res,next) => {
    if(req.session.user){
        res.redirect('/admin/dashboard');    }
    else{
        next();
    }
}

const requiresAuthorization = (req,res,next) => {
    //Check permissions here
}

module.exports = {
    requiresAuthentication, requiresNoAuthentication, requiresAuthorization
}