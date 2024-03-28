const isEmpty = require('../isEmpty');

const storeCategoryFormValidation = (data) => {
    const { name, slug, description } = data;
    const errors = {};
    if(isEmpty(name)){ errors['name'] = 'Name is Required';}
    if(isEmpty(slug)){ errors['slug'] = 'Slug is Required';}
    if(isEmpty(description)){ errors['description'] = 'Description is Required';}

    return {
        isValid: Object.keys(errors).length == 0,
        errors
    }
}
module.exports = {
    storeCategoryFormValidation
}