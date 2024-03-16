/**
 * Handle API for Backend for Reports module
 */
const { getAll, createCategory } = require('../../../services/categories.service');
const {storeCategoryFormValidation} = require('../../../validations/admin/category.validation')
const getAllCategories = async (req,res,next) => {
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
const storeCategory = async (req,res,next) => {
    try {
        const {title, slug, authors, pages, pubDate, baseYear, forecastYear, marketSizeBaseYear,
        marketSizeForecastYear, keyPlayers, content, toc} = req.body
        const reportData = {
            title, slug, authors, infoTitle, pages, pubDate, baseYear, forecastYear, marketSizeBaseYear,
        marketSizeForecastYear, keyPlayers
        }
       
        const {isValid, errors} = storeCategoryFormValidation(req.body);
        if (!isValid) {
            return res.status(400).json({
                status: 400,
                errors
            });
        }
        
        const catId = await createReport(reportData);
        return res.status(200).json({
            status: 200,
            data: {
                list: reports,
                links: []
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
    getAllCategories, storeCategory
}