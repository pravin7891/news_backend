import { HTTP_STATUS }  from '../../constants/index.js';
import * as userService from '../../models/users.repository.js';
 import bcrypt from "bcrypt";
import { errorUnAuthorized } from '../../utils/responses.js';

const loginHandler = async(req,res, next) => {
    try {
        const user = await userService.getUserByEmail(req.body.email);
        if(user){
            const isValid = await bcrypt.compare(req.body.password, user.password);
            if(!isValid){
                //res.app.locals.errorMessage = ;
                return res.status(HTTP_STATUS.UNAUTHORIZED)
                          .json(errorUnAuthorized('Incorrect username or password'));
            }
            const { password, ...rest } = user.dataValues;
            //delete user.password;
            const userPermissions1 = await userService.getUserACLPermissions(req.body.email);
            let perms = []
            userPermissions1.roles.forEach((role) => {
                perms = [ ...perms, ...role.permissions];
            })
            const userPermissions = perms.map(p => p.name);
            const roles = userPermissions1.roles.map(r => r.name)
            req.session.user = { ...rest, userPermissions, roles }
            // req.session.userPermissions = perms;
            return res.redirect('/admin/dashboard');
        } else {
            //res.app.locals.errorMessage = ;
            return res.status(HTTP_STATUS.UNAUTHORIZED)
                      .json(errorUnAuthorized('Incorrect username or password'));
        }
    } catch (error) {
        next(error); 
    }
} 


export {
    loginHandler
}