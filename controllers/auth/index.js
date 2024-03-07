exports.loginViewHandler = async(req,res) => {
    try {
        console.log(req.url,req.get('host'),req.protocol,req.baseUrl, req.originalUrl);
        res.render('admin/login', { title: `Login to ${process.env.APP_NAME}`})
    } catch (error) {
        next(error); 
    }
} 
exports.loginHandler = async(req,res) => {
    try {
        console.log(req.body);
        res.end();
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