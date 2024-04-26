const { getUserProfile } = require('../../../models/users.repository');

const getProfile = async (req, res, next) => {
    try {
        const profile = await getUserProfile(req.session?.user?.email);

        return res.status(200).json({ 
            data: { profile },
            status: 1 
        })
    } catch (error) {
        next(error);
    }
} 

module.exports = {
    getProfile
}