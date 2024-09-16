import jwt from "jsonwebtoken";

export const generateToken = (payload: object) => {
  const options = {
    expiresIn: '1h', // Token expiration time
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET as string, options);
  return token;
};

export const validateJWT = (token: string) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    return decoded;
    } catch (error: any) {
      console.log("JWT EROR", error.message);
      return null;
  }
};

export const isAdmin = (user: any) => {
  try {
      return user.roles.includes('admin');
    } catch (error: any) {
      console.log("ChckRoleAdmin", error.message);
      return false;
  }
};

export const ifGranted = (user: any, perm: string) => {
  try {
      return user.userPermissions.includes(perm);
    } catch (error: any) {
      console.log("ChckPerm", error.message);
      return false;
  }
};