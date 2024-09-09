import isEmail from 'validator/lib/isEmail';
import isEmpty from '../isEmpty.js';

export const storeUserFormValidation = (data) => {
    const { firstName, lastName, email, password } = data;
    const errors = {};
    if(isEmpty(firstName)){ errors['firstName'] = 'First Name is Required';}
    if(isEmpty(lastName)){ errors['lastName'] = 'Last Name is Required';}
    if(isEmpty(email)){ errors['email'] = 'Email is Required';}
        else if(!isEmail(email)){ errors['email'] = 'Email must be valid Email Address'; }

    return {
        isValid: Object.keys(errors).length == 0,
        errors
    }
}

export const updateProfileValidation = (data) => {
    const errors = {};
    if(isEmpty(data)){
        errors['0'] = 'No data provided';
    } else {
        const { firstName, lastName, } = data;

        if(isEmpty(firstName)){ errors['firstName'] = 'First Name is Required';}
        if(isEmpty(lastName)){ errors['lastName'] = 'Last Name is Required';}
    }
   
    return {
        isValid: Object.keys(errors).length == 0,
        errors
    }
}