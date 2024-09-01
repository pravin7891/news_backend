import isEmail from 'validator/lib/isEmail.js';
import isEmpty from '../isEmpty.js';

const loginFormValidation = (data) => {
    const { email, password } = data;
    const errors = {};
    if(isEmpty(email)){ errors['email'] = 'Email is Required';}
    if(!isEmail(email)){ errors['email'] = 'Email is invalid';}
    if(isEmpty(password)){ errors['password'] = 'Password is Required';}
    return {
        isValid: Object.keys(errors).length == 0,
        errors
    }
}
const requestResetPasswordValidation = (data) => {
    const { email } = data;
    const errors = {};
    if(isEmpty(email)){ errors['email'] = 'Email is Required';}
    if(!isEmail(email)){ errors['email'] = 'Email is invalid';}
    return {
        isValid: Object.keys(errors).length == 0,
        errors
    }
}
const resetPasswordValidation = (data) => {
    const { newPassword, confirmNewPassword } = data;
    const errors = {};
    if(isEmpty(newPassword)){ errors['newPassword'] = 'New Password is Required';}
    if(isEmpty(confirmNewPassword)){ errors['confirmNewPassword'] = 'Confirm Password is Required';}
    if(confirmNewPassword !== newPassword){ errors['confirmNewPassword'] = 'Confirm Password should match new password'; }
    return {
        isValid: Object.keys(errors).length == 0,
        errors
    }
}
export  {
    loginFormValidation, requestResetPasswordValidation, resetPasswordValidation
}