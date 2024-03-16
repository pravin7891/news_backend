/**
 * Handle API for Backend for Reports module
 */
const { baseUrl, adminBaseUrl } = require('../../../resources/utils');
const { getAll, createReport, createReportMeta } = require('../../../services/reports.service');
const {addReportFormValidation} = require('../../../validations/admin/report.validation')
const getAllReports = async (req,res,next) => {
    try {
       console.log('Params: ', req.params)
        const reports = await getAll();
        return res.status(200).json({
            status: 1,
            data: {
                list: reports,
                links: []
            }
        })
    } catch (error) {
        console.log('Err: ', error);
        next(error)
    }
}
const addReport = async (req,res,next) => {
    try {
        const {title, slug, categoryId, description, keyword, authors, cagr, pages, pubDate, infoTitle, baseYear, forecastYear, marketSizeBaseYear,
        marketSizeForecastYear, singleUser, multiUser, corporateUser, metaTitle, metaDescription, metaKeywords,  keyPlayers, content, toc} = req.body
        const reportData = {
            userId: 1, categoryId, title, description, keyword, cagr, slug, authors, infoTitle, pages, pubDate, baseYear, forecastYear, marketSizeBaseYear,
        marketSizeForecastYear, singleUser, multiUser, corporateUser, metaTitle, metaDescription, metaKeywords
        }
        const reportMetaData = {
            content, toc, keyPlayers
        }
        const {isValid, errors} = addReportFormValidation(req.body);
        if (!isValid) {
            return res.status(400).json({
                status: 400,
                errors
            });
        }
        
        const reportId = await createReport(reportData);
        await createReportMeta(reportId, reportMetaData);
        return res.status(200).json({
            status: 200,
            data: {
                view_link: res.app.locals.baseUrl + 'report/'+slug,
                edit_link: res.app.locals.adminBaseUrl + 'reports/edit?id=' + reportId
            }
        })
    } catch (error) {
        console.log('Err: ', error);
        return res.status(500).json({
            status: 500,
            message: `Err: ${error.message}`           
        })
    }
}

module.exports = {
    getAllReports, addReport
}