const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

const uploadAssets = async (req, res, next) => {
    try {
        console.log('FILES: ', req.files)
        console.log('Body: ', req.body)

        return res.status(200).json({ 
            data: 'Ok',
            status: 1 
        })
    } catch (error) {
        next(error);
    }
} 

module.exports = {
    uploadAssets
}