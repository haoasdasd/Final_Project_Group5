import jwt, { SignOptions } from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRES_IN } from "./env";

export interface JWTPayload {
  id: string;
  email: string;
  role: "admin" | "user";
}

export const signJWT = (payload: JWTPayload) => {
  const options: SignOptions = { expiresIn: JWT_EXPIRES_IN as any }; // ✅ ép kiểu any
  return jwt.sign(payload, JWT_SECRET as string, options);
};

export const verifyJWT = (token: string) => {
  return jwt.verify(token, JWT_SECRET as string) as JWTPayload;
};
