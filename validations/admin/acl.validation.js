const isEmpty = require('../isEmpty');

const storeRoleFormValidation = (data) => {
    const { name, description } = data;
    const errors = {};
    if(isEmpty(name)){ errors['name'] = 'Name is Required';}
    if(isEmpty(description)){ errors['description'] = 'Description is Required';}

    return {
        isValid: Object.keys(errors).length == 0,
        errors
    }
}

const storePermissionFormValidation = (data) => {
    const { name, description } = data;
    const errors = {};
    if(isEmpty(name)){ errors['name'] = 'Name is Required';}
    else if(! /^[a-z]+(?:_+[a-z]+)*$/.test(name)){
        errors['name'] = 'Name must be lowercase and follows snake case.';
    }
    if(isEmpty(description)){ errors['description'] = 'Description is Required';}

    return {
        isValid: Object.keys(errors).length == 0,
        errors
    }
}
module.exports = {
    storeRoleFormValidation, storePermissionFormValidation
}