import { HTTP_STATUS } from '../../../constants/index.js';
import { getUserProfile } from '../../../models/users.repository.js';
import { successWithData } from '../../../utils/responses.js';

const getProfile = async (req, res, next) => {
    try {
        console.log('req?.user: ', req?.user);
        const profile = await getUserProfile(req?.user?.id);

        return res.status(HTTP_STATUS.OK).json(successWithData(profile))
    } catch (error) {
        next(error);
    }
} 

export  {
    getProfile
}