import { RequestHandler } from "express";
import createHttpError from "http-errors";
import FIREBASE from "../../../libs/firebase";

export const GetMessages: RequestHandler = async (req, res, next) => {
   try {
      const { id } = req.params;
      const querySnapshot = await FIREBASE.COLLECTION.MESSAGES.where("conversation_id", "==", id).orderBy("createdAt", "asc").get();
      const messages = querySnapshot.docs.map((doc) => ({
         ...doc.data(),
         documentId: doc.id,
      }));

      res.status(200).json({
         success: true,
         data: { messages },
         message: "successfully",
      });
   } catch (error) {
      next(createHttpError.InternalServerError());
   }
};
