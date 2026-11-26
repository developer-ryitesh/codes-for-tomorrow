import createHttpError from "http-errors";
import { RequestHandler } from "express";
import UserRepository from "../../../repositories/user.repository";

export const Logout: RequestHandler = async (req, res, next) => {
   try {
      const user = await UserRepository.findById({ id: req.user?.id });
      if (!user) {
         return next(createHttpError.NotFound("User not found"));
      }
      res.cookie("accessToken", "", { maxAge: 0 });
      res.status(200).json({
         message: "logout successfully",
         data: {},
         success: true,
      });
   } catch (error) {
      next(createHttpError.InternalServerError());
   }
};
