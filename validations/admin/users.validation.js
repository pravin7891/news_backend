const { isEmail } = require('validator');
const isEmpty = require('../isEmpty');

const storeUserFormValidation = (data) => {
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
module.exports = {
    storeUserFormValidation
}