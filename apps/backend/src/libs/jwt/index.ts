import createHttpError from "http-errors";
import { Response } from "express";
import jwt from "jsonwebtoken";
import UserRepository from "../../repositories/user.repository";

type TokenData = {
   id: string;
};
export function createJwtLoginToken(tokenData: TokenData, res: Response) {
   const [value, unit] = String(process.env.TOKEN_EXPIRES_IN)?.split("-");
   const token = jwt.sign(tokenData, process.env.JWT_SECRET_KEY as string, {
      expiresIn: `${value}${unit}` as any,
   });
   if (process.env.AUTH_MODE === "HTTP_COOKIE") {
      res.cookie("accessToken", token, {
         expires: new Date(Date.now() + Number(value) * 60 * 1000),
         httpOnly: true,
         sameSite: "strict",
         secure: process.env.NODE_ENV !== "development",
      });
      return null;
   } else {
      return token;
   }
}
export async function verifyToken(accessToken: string) {
   try {
      const verifyUser: any = jwt.verify(accessToken, process.env.JWT_SECRET_KEY as string);
      const user = await UserRepository.findById({ id: verifyUser?.id }); //
      if (!user) {
         throw createHttpError.Unauthorized("User not found");
      }
      return user;
   } catch (error: any) {
      throw error;
   }
}
