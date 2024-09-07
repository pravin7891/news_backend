import { Request, Response, NextFunction } from 'express';
import { HTTP_STATUS } from "../../constants/index";
import * as userService from "#repos/users.repository";
import bcrypt from "bcrypt";
import {
  errorUnAuthorized,
  errorWithValidation,
  successWithNoData,
} from "../../utils/responses";
import { 
  loginFormValidation, 
  requestResetPasswordValidation, 
  resetPasswordValidation 
} from "../../validations/admin/auth.validation";
import { sendEmail } from "../../services/email.service";
import { parseString } from "../../services/parser.service";
import * as authService from "../../services/auth.service";
import { generateRandom } from "#utils";
import dayjs from "dayjs";

const loginHandler = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { errors, isValid } = loginFormValidation(req.body);
    if (!isValid) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorWithValidation(errors));
    }
    const user = await userService.getUserByEmail(req.body.email);
    if (user) {
      const isValid = await bcrypt.compare(req.body.password, user.password);
      if (!isValid) {
        //res.app.locals.errorMessage = ;
        return res
          .status(HTTP_STATUS.UNAUTHORIZED)
          .json(errorUnAuthorized("Incorrect username or password"));
      }
      const { password, ...rest } = user.dataValues;
      //delete user.password;
      const userPermissions1 = await userService.getUserACLPermissions(
        req.body.email 
      );
      let perms: any[] = [];
      userPermissions1.roles.forEach((role: any) => {
        perms = [...perms, ...role.permissions];
      });
      const userPermissions = perms.map((p) => p.name);
      const roles = userPermissions1.roles.map((r) => r.name);
      // req.session.user = { ...rest, userPermissions, roles };
      // req.session.userPermissions = perms;
      // generate access token
      const accessToken = await authService.getUserJWTToken({
                          id: user.id,
                          fullName: user.fullName,
                          userPermissions,
                          roles,
                        });
      return res.status(200).json({
        accessToken,
      });
    } else {
      //res.app.locals.errorMessage = ;
      return res
        .status(HTTP_STATUS.UNAUTHORIZED)
        .json(errorUnAuthorized("Incorrect username or password"));
    }
  } catch (error) {
    next(error);
  }
};

const requestResetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { errors, isValid } = requestResetPasswordValidation(req.body);
    if (!isValid) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorWithValidation(errors));
    }
    const user = await userService.getUserByEmail(req.body.email);
    if (user) {
      const token = generateRandom(50);
      user.token = token;
      user.tokenExpireAt = dayjs().add(2, 'hours');
      await user.save();

      //setup email
      const emailBody = parseString(`<p>Password reset link goes here</p> <a>${process.env.APP_URL}/resetpassword/${token}</a>`, {});
      sendEmail('example@gmail.com', 'test Password reset', emailBody);

      return res.status(HTTP_STATUS.OK).json(successWithNoData('email sent successfuly.'));
    } else {
      //res.app.locals.errorMessage = ;
      return res
        .status(HTTP_STATUS.OK)
        .json(successWithNoData("account does not exists"));
    }
  } catch (error) {
    next(error);
  }
};
const resetPasswordHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { errors, isValid } = resetPasswordValidation(req.body);
      const token = req.headers['x-resetp-token'] ?? null;
      console.log("t: ", token);
      if(!token) {
        return res
          .status(HTTP_STATUS.BAD_REQUEST)
          .json(errorWithValidation('invalid request'));
      }
      if (!isValid) {
        return res
          .status(HTTP_STATUS.BAD_REQUEST)
          .json(errorWithValidation(errors));
      }
      const user = await userService.getUserByToken(token);
      if (user) {
        const { newPassword } = req.body;
        await userService.updateUser(user, { password: newPassword, token: null, tokenExpireAt: null });
        const emailBody = parseString('<p>Password reset successfully</p>', {});
        sendEmail('example@gmail.com', 'test Password reset',emailBody);
        return res.status(HTTP_STATUS.OK).json(successWithNoData());
      } else {
        //res.app.locals.errorMessage = ;
        return res
          .status(HTTP_STATUS.BAD_REQUEST)
          .json(errorWithValidation("Link is expired"));
      }
    } catch (error) {
      next(error);
    }
};

export { loginHandler, requestResetPassword, resetPasswordHandler };
