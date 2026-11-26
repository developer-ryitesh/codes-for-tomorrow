import createHttpError from "http-errors";
import { RequestHandler } from "express";
import UserRepository from "../../../repositories/user.repository";

export const SearchUser: RequestHandler = async (req, res, next) => {
   try {
      const { search } = req?.query;
      const contacts = await UserRepository.search({
         userID: req.user.id,
         searchKey: (search as string)?.trim(),
      });
      res.status(200).json({
         message: "contact successfully fatched",
         data: { contacts },
         success: true,
      });
   } catch (error) {
      next(createHttpError.InternalServerError());
   }
};
