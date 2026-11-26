import createHttpError from "http-errors";
import { RequestHandler } from "express";
import UserRepository from "../../../repositories/user.repository";
import { genSalt, hash } from "bcrypt";

export const Register: RequestHandler = async (req, res, next) => {
   try {
      const { email, password, confirmPassword, first_name, last_name } = req.body;
      if (password !== confirmPassword) {
         return next(createHttpError.BadRequest("password and confirm password in match!"));
      }
      const user = await UserRepository.findByEmail({ email });
      if (user) {
         return next(createHttpError.BadRequest("email already exists!"));
      }
      const salt = await genSalt();
      const hashedPassword = await hash(password, salt);
      await UserRepository.create({
         email,
         password: hashedPassword,
         first_name: first_name ?? null,
         last_name: last_name ?? null,
      });
      res.status(200).json({
         message: "Register successfully",
         data: {},
         success: true,
      });
   } catch (error) {
      next(createHttpError.InternalServerError());
   }
};
