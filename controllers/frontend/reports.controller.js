const reportViewHandler = async(req,res) => {
    try {
        const data = {title: 'Show RD page here'}
        res.render('reports/view', data); 
    } catch (error) {
        next(error);
    }
} 
const reportsListViewHandler = async(req,res) => {
    try {
        const data = {title: 'Show Reports List page here'}
        res.render('reports/list', data); 
    } catch (error) {
        next(error); 
    }
} 

module.exports = {
    reportViewHandler, reportsListViewHandler
}