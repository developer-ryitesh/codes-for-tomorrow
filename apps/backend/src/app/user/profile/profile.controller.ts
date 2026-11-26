import { RequestHandler } from "express";
import UserRepository from "../../../repositories/user.repository";

export const Profile: RequestHandler = async (req, res, next) => {
   try {
      const { first_name, last_name } = req.body;

      const user = await UserRepository.updateProfile({
         id: req.user.id,
         first_name,
         last_name,
      });

      res.status(200).json({
         success: true,
         message: "Profile updated successfully",
         data: user,
      });
   } catch (error) {
      next(error);
   }
};
