/**
 * Handle API for Backend for Reports module
 */
const { getAll } = require('../../../services/reports.service');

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

module.exports = {
    getAllReports
}