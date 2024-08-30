const reportService = require('../../models/reports.repository');

export const listViewHandler = async(req, res, next) => {
    try {
        res.render('admin/reports/list', { title: `Manage Reports`})
    } catch (error) {
        next(error); 
    }
} 

/**
 * Add Report view page handler
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 */
export const addViewHandler = (req, res, next) => {
    try {
        res.render('admin/reports/add', { title: `Add Report`})
    } catch (error) {
        next(error); 
    }
}
/**
 * Edit Report view page handler
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 */
export const editViewHandler = async (req, res, next) => {
    try {
        const report = await reportService.getReport(req.query.id);
        const reportMeta = await reportService.getReportMeta(report.id);
        res.render('admin/reports/edit', { title: `Edit Report`, report, reportMeta})
    } catch (error) {
        next(error); 
    }
}