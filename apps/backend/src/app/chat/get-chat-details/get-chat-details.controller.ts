import { RequestHandler } from "express";
import createHttpError from "http-errors";
import ContactRepository from "../../../repositories/contact.repository";

export const ChatDetails: RequestHandler = async (req, res, next) => {
   try {
      const conversationId = req.params.id;

      const contact = await ContactRepository.getContactConversation({
         userID: req?.user?.id,
         conversation_id: conversationId,
      });
      if (!contact) {
         return next(createHttpError.NotFound("Contact Not Found!"));
      }
      const tsChat = Object.seal({
         id: contact?.id,
         conversation_id: contact.conversation_id,
         avatar: "https://cdn-icons-png.flaticon.com/512/3675/3675805.png",
         name: `${contact?.first_name ?? ""} ${contact?.last_name ?? ""}`.trim() || contact.email,
         members: [contact?.person_id],
         creator: req.user?.id,
      });

      res.status(200).json({
         success: true,
         data: tsChat,
         message: "messages successfully fatched",
      });
   } catch (error) {
      next(createHttpError.InternalServerError());
   }
};
