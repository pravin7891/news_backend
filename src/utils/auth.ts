import jwt from "jsonwebtoken";

export const generateToken = (payload: object) => {
  const secretKey = process.env.JWT_SECRET; // Replace with your own secret key
  const options = {
    expiresIn: '1h', // Token expiration time
  };

  const token = jwt.sign(payload, secretKey, options);
  return token;
};

export const validateJWT = (token: string) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
    } catch (error: any) {
      console.log("JWT EROR", error.message);
      return null;
  }
};