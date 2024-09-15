/**
 * Handle API for Backend for Pressreleases module
 */
import { Request, Response, NextFunction } from "express";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
dayjs.extend(utc)
dayjs.extend(timezone)
import fs from "fs"
import { formatBytes } from "#utils";
import builder from "xmlbuilder"
import * as newsService from "#repos/news.repository";

export const getAllSitemaps = async (req: Request, res: Response, next: NextFunction ) => {
    try {
       const sitemaps: Array<any> = [];

        const flist = fs.readdirSync('public/sitemaps', { encoding: 'utf8' });
        flist.forEach(f => {
           const fstat =  fs.statSync('public/sitemaps/' + f);
           sitemaps.push({
             name: f,
             path: `/sitemaps/${f}`,
             size: formatBytes(fstat.size),
             modifiedDate: dayjs(fstat.mtime).format('D MMM, YYYY hh:mm A'),
             createdDate: dayjs(fstat.ctime).format('D MMM, YYYY hh:mm A'),
           })
        })
        return res.status(200).json({
            status: 1,
            data:{
                list: sitemaps
            }
        })
    } catch (error) {
        next(error)
    }
}

export const generateSitemap = async (req: Request, res: Response, next: NextFunction) => {
    try {
       const count = 120; //await newsService.getPostsCount({ isDraft: 0 });
       const totalNoOfStmp = Math.ceil(count/1);
       const reportBaseUrl = `${process.env.APP_BASE_URL}/report/`;

       //console.log('count', count, 'totalNoOfStmp', totalNoOfStmp);
       let sitemapUrls = []
        

       //Sitemap Index
       for (let index = 1; index <= totalNoOfStmp; index++) {
        const offset = (index - 1) * 1;
        
        const list: Array<any> = []; //await newsService.getPosts(offset, 1);
        const stUrls: Array<{ loc?: string, lastmod?: string}> = [];
        list.forEach((report: any) => {
         console.log('updatedAt',report.updatedAt, dayjs(report.updatedAt).format())
         const updatedAt = dayjs(report.updatedAt).tz('Asia/Kolkata', true).format();
         stUrls.push({
             loc: `${reportBaseUrl}${report.slug}`,
             lastmod: `${updatedAt}`
         })
        })
         var obj = {
             urlset: {
                 '@xmlns':"http://www.sitemaps.org/schemas/sitemap/0.9",
                 '@xmlns:xsi':"http://www.w3.org/2001/XMLSchema-instance",
                 '@xsi:schemaLocation': "http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd",
               url: stUrls
             }
         }
         const sitemapXml = builder.create(obj,{
             encoding: 'utf-8',
         }).end({ pretty: true});
        const sitemapUrlPath = `sitemaps/sitmap-reports-${index}.xml`
        fs.writeFileSync(`public/${sitemapUrlPath}`, sitemapXml, { flag: 'w+'});
        sitemapUrls.push({
            loc: `${reportBaseUrl}${sitemapUrlPath}`,
            lastmod: `${dayjs().format()}`
        })

        //Writing sitemap index file

       }
       
       

    var StIndexObj = {
        sitemapindex: {
            '@xmlns':"http://www.sitemaps.org/schemas/sitemap/0.9",
            sitemap: sitemapUrls
        }
    }
    const sitemapIndexXml = builder.create(StIndexObj,{
        encoding: 'utf-8',
    }).end({ pretty: true});
    fs.writeFileSync('public/sitemaps/sitmap-reports.xml', sitemapIndexXml, { flag: 'w+'});
    return res.status(200).json({ status: 1 })
       
    } catch (error) {
        next(error) 
    }
}

export const applyBulkActions = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {chkrow, action} = req.body;
        switch (action) {
            case 'delete':
                chkrow.forEach((fpath: string) => {
                    fs.unlinkSync('public' + fpath);
                })
                break;
            // case 'make_draft':
            //         await bulkUpdateByIds(chkrow, { isDraft: 1 });
            //     break;
            // case 'make_active':
            //         await bulkUpdateByIds(chkrow, { isDraft: 0 });
            //     break;
        
            default:
                break;
        }
        return res.status(200).json({ status: 1 })
    } catch (error) {
       next(error);
    }
}