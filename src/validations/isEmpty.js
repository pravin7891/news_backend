const isEmpty = (str) => {
    return str == undefined 
            || (typeof str == 'object' && Object.keys(str).length == 0) 
            || (Array.isArray(str) && str.length == 0)
           || str == null 
           || str == "" 
}

export default isEmpty;