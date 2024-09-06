import { getUserByPk } from "#repos/users.repository.js";
import * as loginhistoryRepo from "#repos/loginhistory.repository.js";
import { generateToken } from "../utils/auth.js";
import { where } from "sequelize";
import { TABLE_COLUMNS } from "../constants/index.js";


export const getUserJWTToken = async (user) => {
    if(process.env.ALLOW_MULTILOGINS){
        await loginhistoryRepo.logoutPreviousLogins({
            userId: user.id,
        })    
    }
    const lh = await loginhistoryRepo.store({
        userId: user.id,
        deviceOs: "Android",
        deviceType: "mobile",
        ipAddress: "125.20.23.6",
        isActive: true,
    })
    const token = generateToken({
        ...user,
        loginhistory: lh.id
    });
    return token;
}

export const userSessionLogout = async (lhId) => {
    
    // if logout from all devices
    // await loginhistoryRepo.markInvalid(lhId, TABLE_COLUMNS.USERID);

    await loginhistoryRepo.markInvalid(lhId);     
    return true;
}