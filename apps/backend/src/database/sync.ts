import { ContactModel } from "../schemas/contact.model";
import { UserModel } from "../schemas/user.model";
import { db } from "./connection";

export const syncDatabase = async (): Promise<void> => {
   try {
      // Check database connection
      await db.query("SELECT 1");

      console.log("Database connected successfully");

      // Create all tables
      for (const model of [UserModel, ContactModel]) {
         await db.query(model);
      }

      console.log("All database tables synchronized successfully");
   } catch (error) {
      console.error("Database synchronization failed:", error);

      throw error;
   }
};
