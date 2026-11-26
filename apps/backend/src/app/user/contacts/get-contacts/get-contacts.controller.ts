import { RequestHandler } from "express";
import createHttpError from "http-errors";
import ContactRepository from "../../../../repositories/contact.repository";

export const GetContacts: RequestHandler = async (req, res, next) => {
   try {
      const result = await ContactRepository.getContacts({ userID: req.user.id });

      const contacts = result?.map((contact) => ({
         id: contact?.id,
         conversation_id: contact.conversation_id,
         name: `${contact?.first_name ?? ""} ${contact?.last_name ?? ""}`.trim() || contact.email,
         avatar: "https://cdn-icons-png.flaticon.com/512/3675/3675805.png",
         email: contact?.email,
      }));

      res.status(200).json({
         success: true,
         data: { contacts },
         message: "successfully",
      });
   } catch (error) {
      next(createHttpError.InternalServerError());
   }
};
