import jwt, { JwtPayload } from "jsonwebtoken";

export const verifyToken = (token: string) => {
  const decodedToken = jwt.verify(token, process.env.JWTSECRET!) as JwtPayload;
  return decodedToken;
};
