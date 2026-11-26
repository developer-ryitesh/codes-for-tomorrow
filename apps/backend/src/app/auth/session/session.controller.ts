import createHttpError from "http-errors";
import { RequestHandler } from "express";

export const Session: RequestHandler = async (req, res, next) => {
   try {
      res.status(200).json({
         message: "user successfully fatched!",
         data: {
            user: (req as any)?.user,
         },
         success: true,
      });
   } catch (error) {
      next(createHttpError.InternalServerError());
   }
};
//
