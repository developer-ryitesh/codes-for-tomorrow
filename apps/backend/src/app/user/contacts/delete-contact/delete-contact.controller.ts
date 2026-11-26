import { NextFunction, Request, Response, RequestHandler } from "express";
import createHttpError from "http-errors";
import { SocketEmitter } from "../../../../socket/socket";
import ContactRepository from "../../../../repositories/contact.repository";

export const DeleteContact: RequestHandler = async (req, res, next) => {
   try {
      const { id } = req.params;

      const userID = req.user?.id;
      if (!userID) {
         return next(createHttpError.Unauthorized("User not authenticated"));
      }

      const result = await ContactRepository.deleteByChatID({
         userID: userID,
         personID: id,
      });

      if (result.affectedRows === 0) {
         return next(createHttpError.NotFound("Contact not found"));
      }

      SocketEmitter({
         req,
         eventName: "refresh_contacts",
         to: [userID],
      });

      res.status(200).json({
         message: "Contact deleted successfully",
         data: {},
         success: true,
      });
   } catch (error) {
      console.error("DeleteContactController:", error);
      return next(createHttpError.InternalServerError());
   }
};
