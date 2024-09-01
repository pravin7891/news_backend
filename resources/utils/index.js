import { Routes } from '../../routes/customRoutes.js';

const stripTags = (input, allowed=[]) => {
    return input.replace( new RegExp( `\\s*<(?!\/?\\b(${allowed.join('|')})\\b)[^>]+>\\s*`, 'gmi' ), '');
}
const url = (rname, params={}) => {
    const routname = staticRoutes[rname];
    return;
}
const ucfirst = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
function singularize(word) {
    const endings = {
        ves: 'fe',
        ies: 'y',
        i: 'us',
        zes: 'ze',
        ses: 's',
        es: 'e',
        s: ''
    };
    return word.replace(
        new RegExp(`(${Object.keys(endings).join('|')})$`), 
        r => endings[r]
    );
}
const getDateString = (dt) => {
    const dtt = new Date(dt);
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const m = (months[dtt.getMonth()]);
    const yr = dtt.getFullYear();
    let hr2 = dtt.getHours();
    let minutes = dtt.getMinutes();
    const ampm = hr2 >= 12 ? 'PM' : 'AM';
  let hours = hr2 % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  hours = hours < 10 ? '0'+hours : hours;
  minutes = minutes < 10 ? '0'+minutes : minutes;
  var strTime = hours + ':' + minutes + ' ' + ampm;
    return `${dtt.getDay()} ${m}, ${yr} ${strTime}`;
}

function formatBytes(bytes, decimals = 2) {
    if (!+bytes) return '0 Bytes'

    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ['Bytes', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB']

    const i = Math.floor(Math.log(bytes) / Math.log(k))

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}
function reverse(name, obj) { 
    let routeObj = Routes.find(r => r.name == name);
    if(!routeObj){ return ''}
    return routeObj.route.replace(/(\/:\w+\??)/g, function (m, c) { 
        c=c.replace(/[/:?]/g, ''); 
        console.log(c, obj[c]);
        return obj[c] ? '/' + obj[c] : ""; 
    }); 
}

const includesAny = (arr, values = ['admin', 'administrator', 'root']) => values.some(v => arr.includes(v));

export  {
    stripTags, getDateString, reverse, ucfirst, singularize, formatBytes, includesAny
}