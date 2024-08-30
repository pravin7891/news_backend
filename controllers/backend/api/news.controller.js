/**
 * Handle API for Backend for News module
 */
import ejs from "ejs";
import { unlink } from "node:fs";
import * as newsService from "../../../models/news.repository.js";
// const newsService = require('../../../models/news.repository');
import * as uploadedFilesService from "../../../models/uploadedfile.repository.js";
// const uploadedFilesService = require('../../../models/uploadedfile.repository');
// const {addPrFormValidation} = require('../../../validations/admin/cms.validation');
import { addPrFormValidation } from "../../../validations/admin/cms.validation.js";

const getAllNews = async (req,res,next) => {
    try {
       const { s, page, perPage=15, sortBy, sortOn} = req.query;
        const { list, totalCount } = await newsService.getAllNews(s, page, perPage, sortOn, sortBy );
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
 * Add News API
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns null
 */
const addNews = async (req,res,next) => {
    try {
        const {title, slug, reportId, content} = req.body;        
       
        const {isValid, errors} = addPrFormValidation(req.body);
        if (!isValid) {
            return res.status(400).json({
                status: 400,
                errors
            });
        }
        const pr = await newsService.storeNews({
            title, slug, reportId, content
        });
        if (req.file) {
            pr.createUploadedFile({
                name: req.file.originalname,
                path: req.file.path.replace('public\\', ''), // remove public from path string
                filesize: req.file.size,
                filetype: req.file.mimetype
            })  
        }
        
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

const getNews = async (req,res,next) => {
    try {
        const resource = await newsService.getNews(req.params.id);
        return res.status(200).json({
            status: 200,
            data: { ...resource }
        })
    } catch (error) {
        next(error);
    }
}

const updateNews = async (req,res,next) => {
    try {
        const { for:for1, ...formData } = req.body;
        console.log(req.params.id, formData);
        //clear uploaded Files
        const pr = await newsService.getNews(req.params.id, true);
        
        await newsService.updateNews(pr.id, formData, true);
        if (req.file) {
            if(pr.files){
                pr.files.forEach(file => {
                    unlink('public/'+file.path, (err) => {
                        if (err) throw err;
                        console.log('path/file.txt was deleted');
                      });
                });
            }
            await uploadedFilesService.storeUploadedFile({
                uploadableId: pr.id,
                uploadableType: 'pressrelease',
                name: req.file.originalname,
                path: req.file.path.replace("public\\", ''), // remove public from path string
                filesize: req.file.size,
                filetype: req.file.mimetype
            })
        }
        const pr1 = await newsService.getNews(pr.id, true);
        const pressrelease = { ...pr1.dataValues } 

        pressrelease.featured_image = pressrelease.files.length > 0 ? pressrelease.files[0].path : "";
        pressrelease.link = `/pressrelease/${pressrelease.slug}`;
        pressrelease.edit_link = `/admin/pressreleases/edit/${pressrelease.id}`;

        return res.status(200).json({
            status: 200,
            data: pressrelease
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
                    await newsService.bulkDeleteByIds(chkrow);
                break;
            case 'make_draft':
                    await newsService.bulkUpdateByIds(chkrow, { isDraft: 1 });
                break;
            case 'make_active':
                    await newsService.bulkUpdateByIds(chkrow, { isDraft: 0 });
                break;
        
            default:
                break;
        }
        return res.status(200).json({ status: 1 })
    } catch (error) {
       next(error);
    }
}
export {
    getAllNews, addNews, getNews, applyBulkActions, updateNews
}