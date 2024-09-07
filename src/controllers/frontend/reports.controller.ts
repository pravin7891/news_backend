import { Request, Response, NextFunction } from 'express';

const reportViewHandler = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const data = {title: 'Show RD page here'}
        res.render('reports/view', data); 
    } catch (error) {
        next(error);
    }
} 
const reportsListViewHandler = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const data = {title: 'Show Reports List page here'}
        res.render('reports/list', data); 
    } catch (error) {
        next(error); 
    }
} 

export {
    reportViewHandler, reportsListViewHandler
}