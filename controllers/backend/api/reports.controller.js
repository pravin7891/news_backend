/**
 * Handle API for Backend for Reports module
 */
const ejs = require('ejs');
const dayjs = require('dayjs');
const { Report } = require('../../../models/');
const { baseUrl, adminBaseUrl } = require('../../../resources/utils');
const { getAll, createReport, createReportMeta, bulkDeleteByIds, bulkUpdateByIds, updateReportById, updateReportMetaByReportId } = require('../../../models/reports.repository');
const {addReportFormValidation} = require('../../../validations/admin/report.validation')
const getAllReports = async (req,res,next) => {
    try {
       const { s, categoryId, page, perPage=15, sortBy, sortOn} = req.query;
        const {list, totalCount } = await getAll(s, categoryId, page, perPage, sortOn, sortBy );
        const totalPages = Math.ceil(totalCount / perPage);
        const pagin = await ejs.renderFile(__dirname + '../../../../views/admin/partials/api-pagination-link.ejs', {
            current: page, totalPages, totalCount, perPage
        });
                
        return res.status(200).json({
            status: 1,
            data: {
                list,
                links: pagin
            }
        })
    } catch (error) {
        next(error)
    }
}

/**
 * Add Report API
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns null
 */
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
        
        const report = await createReport(reportData);
        await createReportMeta(report.id, reportMetaData);
        return res.status(200).json({
            status: 200,
            data: {
                view_link: res.app.locals.baseUrl + 'report/'+slug,
                edit_link: res.app.locals.adminBaseUrl + 'reports/edit?id=' + report.id
            }
        })
    } catch (error) {
        next(error);
    }
}
const updateReport = async (req,res,next) => {
    try {
        const { for:for1, ...formData } = req.body;
        console.log(req.params.id, formData);
        await updateReportById(req.params.id, formData);
        return res.status(200).json({
            status: 200,
            data: {}
        })
    } catch (error) {
        next(error);
    }
}
/**
 * Apply bulk actions reports
 */
const applyBulkActions = async (req,res,next) => {
    try {
        const {chkrow, action} = req.body;
        switch (action) {
            case 'delete':
                    await bulkDeleteByIds(chkrow);
                break;
            case 'make_draft':
                    await bulkUpdateByIds(chkrow, { isDraft: 1 });
                break;
            case 'make_active':
                    await bulkUpdateByIds(chkrow, { isDraft: 0 });
                break;
        
            default:
                break;
        }
        return res.status(200).json({ status: 1 })
    } catch (error) {
       next(error);
    }
}
module.exports = {
    getAllReports, addReport, applyBulkActions, updateReport
}