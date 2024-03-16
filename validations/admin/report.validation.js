const validator = require('validator')
const isEmpty = require('../isEmpty');
const addReportFormValidation = (data) => {
    const { title, slug, infoTitle, keyword, categoryId, 
        authors, studyPeriod, pubDate, 
        pages, keyPlayers,  
        baseYear, forecastYear, marketSizeBaseYear,
        marketSizeForecastYear, 
        cagr, singleUser, multiUser, corporateUser,
        metaTitle, metaDescription, metaKeywords } = data;
    const errors = {};
    if(isEmpty(title)){ errors['title'] = 'Title is Required';}
    if(isEmpty(slug)){ errors['slug'] = 'Slug is Required';}
    if(isEmpty(categoryId)){ errors['category'] = 'Category is Required';} 
        else if(!validator.isInt(categoryId)){errors['categoryId'] = 'Category must be Integer';}
    if(isEmpty(authors)){ errors['authors'] = 'Authors is Required';}
    if(isEmpty(infoTitle)){ errors['infoTitle'] = 'Info Title is Required';}
    if(isEmpty(keyword)){ errors['keyword'] = 'Keyword is Required';}
    if(isEmpty(studyPeriod)){ errors['studyPeriod'] = 'Study Period is Required';}
    if(isEmpty(pubDate)){ errors['pubDate'] = 'Published Date is Required';}
    if(isEmpty(pages)){ errors['pages'] = 'Pages is Required';}
    if(isEmpty(forecastYear)){ errors['forecastYear'] = 'Forecast Year is Required';}
    if(isEmpty(marketSizeBaseYear)){ errors['marketSizeBaseYear'] = 'Market Size (Base Year) is Required';}
    if(isEmpty(marketSizeForecastYear)){ errors['marketSizeForecastYear'] = 'Market Size (Forecast Year) is Required';}
    if(isEmpty(cagr)){ errors['cagr'] = 'CAGR is Required';}
    if(isEmpty(singleUser)){ errors['singleUser'] = 'Single User is Required';}
    if(isEmpty(multiUser)){ errors['multiUser'] = 'Multi User is Required';}
    if(isEmpty(corporateUser)){ errors['corporateUser'] = 'Corporate User is Required';}
    if(isEmpty(metaTitle)){ errors['metaTitle'] = 'Meta Title is Required';}
    if(isEmpty(metaDescription)){ errors['metaDescription'] = 'Meta Description is Required';}
    if(isEmpty(metaKeywords)){ errors['metaKeywords'] = 'Meta Keywords is Required';}
    if(isEmpty(keyPlayers)){ errors['keyPlayers'] = 'Key Players is Required';}

    return {
        isValid: Object.keys(errors).length == 0,
        errors
    }
}
module.exports = {
    addReportFormValidation
}