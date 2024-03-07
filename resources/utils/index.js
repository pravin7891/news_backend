const {staticRoutes} = require('../../routes/customRoutes');

const stripTags = (input, allowed=[]) => {
    return input.replace( new RegExp( `\\s*<(?!\/?\\b(${allowed.join('|')})\\b)[^>]+>\\s*`, 'gmi' ), '');
}
const url = (rname, params={}) => {
    const routname = staticRoutes[rname];
    return;
}
module.exports = {
    stripTags
}