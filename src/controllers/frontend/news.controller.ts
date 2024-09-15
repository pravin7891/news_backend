import { Request, Response, NextFunction } from 'express';

export const newsViewHandler = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const data = {title: 'Show RD page here'}
        res.render('reports/view', data); 
    } catch (error) {
        next(error);
    }
} 
export const newsListViewHandler = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const data = {title: 'Show Reports List page here'}
        res.render('reports/list', data); 
    } catch (error) {
        next(error); 
    }
} 