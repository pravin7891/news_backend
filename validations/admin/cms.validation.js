const { isEmail } = require('validator');
const isEmpty = require('../isEmpty');

const addPrFormValidation = (data) => {
    const { title, slug, reportId, content } = data;
    const errors = {};
    if(isEmpty(title)){ errors['title'] = 'Title is Required';}
    if(isEmpty(slug)){ errors['slug'] = 'Slug is Required';}
    if(isEmpty(reportId)){ errors['reportId'] = 'Report is Required';}
    if(isEmpty(content)){ errors['content'] = 'Content is Required';}
    
    return {
        isValid: Object.keys(errors).length == 0,
        errors
    }
}
module.exports = {
    addPrFormValidation
}