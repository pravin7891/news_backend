
export const listViewHandler = async(req, res, next) => {
    try {
        res.render('admin/sitemaps-list', { title: `Manage Sitemaps`})
    } catch (error) {
        next(error); 
    }
} 