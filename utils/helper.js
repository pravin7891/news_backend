import bcrypt from "bcrypt";

export const encryptString = (str) => bcrypt.hashSync(str, bcrypt.genSaltSync(8));

export const generateRandom = (length) => {
    let result = '';
    const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  };

export const includesAny = (arr, values = ['admin', 'administrator', 'root']) => values.some(v => arr.includes(v));
