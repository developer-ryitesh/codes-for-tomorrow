import { RequestHandler } from "express";
import createHttpError from "http-errors";
import UserRepository from "../../../../repositories/user.repository";
import ContactRepository from "../../../../repositories/contact.repository";

export const AddContact: RequestHandler = async (req, res, next) => {
   try {
      const { userID } = req.body;
      const currentUserID = req.user?.id;
      if (!currentUserID) {
         return next(createHttpError.Unauthorized("Authentication required"));
      }
      if (currentUserID === userID) {
         return next(createHttpError.BadRequest("You cannot add yourself"));
      }
      const person = await UserRepository.findById({ id: userID });

      if (!person) {
         return next(createHttpError.NotFound("User not found"));
      }
      const result = await ContactRepository.create({
         userID: currentUserID,
         personID: userID,
      });

      res.status(201).json({
         success: true,
         message: "Contact successfully added",
         data: {
            id: result.insertId,
            userID: currentUserID,
            personID: userID,
         },
      });
   } catch (error: any) {
      if (error.code === "ER_DUP_ENTRY") {
         return next(createHttpError.Conflict("Contact already exists"));
      }
      return next(createHttpError.InternalServerError());
   }
};
