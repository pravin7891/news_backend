/**
 * Handle API for Backend for Pressreleases module
 */
const ejs = require('ejs');
const dayjs = require('dayjs');
var utc = require('dayjs/plugin/utc')
var timezone = require('dayjs/plugin/timezone')
dayjs.extend(utc)
dayjs.extend(timezone)
const fs = require('fs');
const utils = require('../../../resources/utils');
const builder = require('xmlbuilder');
const userService = require('../../../models/reports.repository')

const getAllSitemaps = async (req,res,next) => {
    try {
       const sitemaps = [];
        // const { list, totalCount } = await prService.getAllPressreleases(s, page, perPage, sortOn, sortBy );
        // const totalPages = Math.ceil(totalCount / perPage);
        // const pagin = await ejs.renderFile(__dirname + '../../../../views/admin/partials/api-pagination-link.ejs', {
        //     current: page, totalPages, totalCount, perPage
        // });

        const flist = fs.readdirSync('public/sitemaps', { encoding: 'utf8', flag: 'r' });
        flist.forEach(f => {
           const fstat =  fs.statSync('public/sitemaps/' + f);
           sitemaps.push({
             name: f,
             path: `/sitemaps/${f}`,
             size: utils.formatBytes(fstat.size),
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
const generateSitemap = async (req,res,next) => {
    try {
       const count = await userService.getReportsCount({ isDraft: 0 });
       const totalNoOfStmp = Math.ceil(count/1);
       const reportBaseUrl = `${process.env.APP_BASE_URL}/report/`;

       //console.log('count', count, 'totalNoOfStmp', totalNoOfStmp);
       let sitemapUrls = []
        

       //Sitemap Index
       for (let index = 1; index <= totalNoOfStmp; index++) {
        const offset = (index - 1) * 1;
        
        const list = await userService.getReports(offset, 1);
        const stUrls = [];
        list.forEach((report) => {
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
const applyBulkActions = async (req,res,next) => {
    try {
        const {chkrow, action} = req.body;
        switch (action) {
            case 'delete':
                chkrow.forEach((fpath) => {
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
module.exports = {
    getAllSitemaps, generateSitemap, applyBulkActions
}