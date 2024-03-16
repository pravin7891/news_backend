const isEmpty = (str) => {
    return str == undefined 
           || str == null 
           || str == "" 
           || (typeof str == 'object' && Object.keys(str).length == 0) 
           || (Array.isArray(str) && str.length == 0)
}

module.exports = isEmpty;