/**
 * Handle API for Backend for Pressreleases module
 */
const ejs = require('ejs');
const dayjs = require('dayjs');
const prService = require('../../../services/pr.service');
const {addPrFormValidation} = require('../../../validations/admin/cms.validation');

const getAllPressreleases = async (req,res,next) => {
    try {
       const { s, page, perPage=15, sortBy, sortOn} = req.query;
        const { list, totalCount } = await prService.getAllPressreleases(s, page, perPage, sortOn, sortBy );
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
 * Add Pressrelease API
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns null
 */
const addPressrelease = async (req,res,next) => {
    try {
        const {title, slug, reportId, content} = req.body;        
       
        const {isValid, errors} = addPrFormValidation(req.body);
        if (!isValid) {
            return res.status(400).json({
                status: 400,
                errors
            });
        }
        console.log(req.file);
        const pr = await prService.storePressrelease({
            title, slug, reportId, content
        });
        pr.createUploadedFile({
            name: req.file.originalname,
            path: req.file.path,
            filesize: req.file.size,
            filetype: req.file.mimetype
        })
        return res.status(200).json({
            status: 200,
            message: "Press release added successfully.",
            data: {
                view_link: res.app.locals.baseUrl + '/pressrelease/'+slug,
                edit_link: res.app.locals.adminBaseUrl + 'pressreleases/edit?id=' + pr.id
            }
        })
    } catch (error) {
        next(error);
    }
}

const getPressrelease = async (req,res,next) => {
    try {
        const resource = await prService.getPressrelease(req.params.id);
        return res.status(200).json({
            status: 200,
            data: { ...resource }
        })
    } catch (error) {
        next(error);
    }
}

const updatePressrelease = async (req,res,next) => {
    try {
        const { for:for1, ...formData } = req.body;
        console.log(req.params.id, formData);
        await prService.updatePressrelease(req.params.id, formData);
        return res.status(200).json({
            status: 200,
            data: {}
        })
    } catch (error) {
        next(error);
    }
}
/**
 * [TBD] - Apply bulk actions reports
 */
const applyBulkActions = async (req,res,next) => {
    try {
        const {chkrow, action} = req.body;
        switch (action) {
            case 'delete':
                    await prService.bulkDeleteByIds(chkrow);
                break;
            case 'make_draft':
                    await prService.bulkUpdateByIds(chkrow, { isDraft: 1 });
                break;
            case 'make_active':
                    await prService.bulkUpdateByIds(chkrow, { isDraft: 0 });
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
    getAllPressreleases, addPressrelease, getPressrelease, applyBulkActions, updatePressrelease
}