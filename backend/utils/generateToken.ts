import jwt, { SignOptions } from "jsonwebtoken";

export const generateRefreshToken = (userId: string) => {
  const refreshToken = jwt.sign({ userId }, process.env.JWTREFRESHSECRET!, {
    expiresIn: process.env.REFRESH_JWT_EXPIRES_IN as SignOptions["expiresIn"],
  });

  return refreshToken;
};

export const generateToken = (userId: string, email: string) => {
  const token = jwt.sign(
    { userId: userId, email: email },
    process.env.JWTSECRET!,
    {
      expiresIn: process.env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
    }
  );

  return token;
};
