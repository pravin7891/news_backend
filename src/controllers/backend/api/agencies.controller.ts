/**
 * Handle API for Backend for News module
 */
import { Request, Response, NextFunction } from "express";
import ejs from "ejs";
import { unlink } from "node:fs";
// import { findOne, findAll, update, } from "#repos/agencies.repository";
import * as agenService from "#repos/agencies.repository";
// const uploadedFilesService = require('#repos/uploadedfile.repository');
// const {addPrFormValidation} = require('../../../validations/admin/cms.validation');
import { errorUnAuthorized, getCmsUrl, getSiteUrl, ifGranted, isAdmin, successWithData, successWithPagination } from "#utils";
import { HTTP_STATUS } from "../../../constants";
import { BadRequestException, NotFoundException, ServerException } from "../../../common/customExceptions";
import { checkPermission, checkRole } from "#repos/acl.repository";
type PagingResult = {
    list?: Array<any>; 
    totalCount?: number;
  }
  
interface RequestParams {}

interface ResponseBody {}

interface RequestBody {}

interface RequestQuery {
    s: string; 
    page: number; 
    perPage: number; 
    sortBy: string | undefined; 
    sortOn:string | undefined;
}

export const getAll = async (req: Request<RequestParams, ResponseBody, RequestBody, RequestQuery>, res: Response, next: NextFunction) => {
    try {
       const { s, page, perPage, sortBy, sortOn }: RequestQuery = req.query;
        const pagingData = await agenService.getAll(s, page, perPage, sortOn, sortBy );
        const { list, totalCount }: PagingResult = pagingData;
        const totalPages: number = Math.ceil(totalCount / perPage);
        // const pagin = await ejs.renderFile(__dirname + '../../../../views/admin/partials/api-pagination-link.ejs', {
        //     current: page, totalPages, totalCount, perPage
        // }); 
        return res.status(200).json(successWithPagination(list, totalCount, totalPages, page, perPage));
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
export const add = async (req: Request, res: Response, next: NextFunction) => {
    try {
        
        const createObj = { ...req.body };
        createObj.userId = req.user?.id;
        if (req.file) {
            // pr.createUploadedFile({
            //     name: req.file.originalname,
            //     path: req.file.path.replace('public\\', ''), // remove public from path string
            //     filesize: req.file.size,
            //     filetype: req.file.mimetype
            // })  
            createObj.featuredImage = req.file.path.replace('public\\', '');
        }
        const post = await agenService.store(createObj);
       const data = {
            ...post.dataValues,
        }      
        return res.status(HTTP_STATUS.OK).json(successWithData(data))
    } catch (error) {
        next(error);
    }
}

export const getOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log("req.params.id: ", req.params.agencyId);
        console.log("req.resource ", req?.resource);
        const resource = await agenService.findOne(Number(req.params.agencyId));
        if(!resource){
          next(new NotFoundException("resource not found"));
        }
        return res.status(HTTP_STATUS.OK).json(successWithData(resource))
    } catch (error) {
        next(error);
    }
}

export const update = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { for:for1, ...formData } = req.body;
        
        //clear uploaded Files
        const post = await agenService.findOne(Number(req.params.id)); 
        // console.log("USer: ", req.user, post.dataValues);

        //Check if owner of the post or admin or author or with permission EDIT_OTHERS_POST
        const ifAllow = ifGranted(req.user, 'EDIT_OTHERS_POST');
        const isAdm = isAdmin(req.user);
        console.log("CHECKING POST OWNER or PERMISSION HOLDER: ", isAdm, ifAllow, post.user.id === req.user.id)

        if (!isAdm && !ifAllow && post.user.id !== req.user.id) {
            return res.status(401).json(errorUnAuthorized("you are not authorized to perform this action."));
        }
        await agenService.update(post.id, formData);
        if (req.file) {
            if(post.files){
                post.files.forEach((file: Express.Multer.File) => {
                    unlink('public/'+file.path, (err) => {
                        if (err) throw err;
                        console.log('path/file.txt was deleted');
                      });
                });
            }           
        }
        const post1 = await agenService.findOne(post.id);
        const data = { ...post1.dataValues } 

        data.featured_image = data.files.length > 0 ? data.files[0].path : "";
        // data.link = `/data/${data.slug}`;
        // data.edit_link = `/admin/datas/edit/${data.id}`;

        return res.status(HTTP_STATUS.OK).json(successWithData(data))
    } catch (error) {
        next(error);
    }
}