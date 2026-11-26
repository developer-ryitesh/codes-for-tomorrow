import { RequestHandler } from "express";
import createHttpError from "http-errors";
import { compare } from "bcrypt";
import { createJwtLoginToken } from "../../../libs/jwt";
import UserRepository from "../../../repositories/user.repository";

export const Login: RequestHandler = async (req, res, next) => {
   try {
      const { email, password } = req.body;
      if (!email || !password) {
         return next(createHttpError.BadRequest("email , password  required!"));
      }
      const user = await UserRepository.findByEmail({ email });

      if (!user) {
         return next(createHttpError.NotFound("entry not exist"));
      }
      let match = await compare(password, user.password as string);
      if (!match) {
         return next(createHttpError.Unauthorized());
      }

      const accessToken = createJwtLoginToken({ id: user.id as string }, res);
      res.status(200).json({
         message: "login successfully",
         data: accessToken ? { accessToken } : {},
         success: true,
      });
   } catch (error) {
      next(createHttpError.InternalServerError());
   }
};
//
