export const homeViewHandler = async(req,res) => {
    try {
        if (req.session.views) {
            req.session.views++
            res.setHeader('Content-Type', 'text/html')
            res.write('<p>views: ' + req.session.views + '</p>')
            res.write('<p>expires in: ' + (req.session.cookie.maxAge / 1000) + 's</p>')
            res.end()
          } else {
            req.session.views = 1
            res.end('welcome to the session demo. refresh!')
          }
        //res.render('index', { title: 'Welcome to ExpressJS'}); 
    } catch (error) {
        next(error);
    }
} 
export const contactFormViewHandler = async(req,res) => {
    try {
        
    } catch (error) {
        next(error); 
    }
} 
export const aboutUsViewHandler = async(req,res) => {
    try {
        
    } catch (error) {
        next(error); 
    }
} 