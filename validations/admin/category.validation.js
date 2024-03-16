const isEmpty = require('../isEmpty');

const storeCategoryFormValidation = (data) => {
    const { title, slug, description } = data;
    const errors = {};
    if(isEmpty(title)){ errors['title'] = 'Title is Required';}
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