import bcrypt from "bcrypt";

export const encryptString = (str: string) => bcrypt.hashSync(str, bcrypt.genSaltSync(8));

export const generateRandom = (length: number) => {
    let result = '';
    const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  };

export const includesAny = (arr: Array<any>, values = ['admin', 'administrator', 'root']) => values.some(v => arr.includes(v));
export const getSiteUrl = (str: string) => `${process.env.FE_BASE_URL}${str}`;
export const getCmsUrl = (str: string) => `${process.env.APP_BASE_URL}${str}`;
