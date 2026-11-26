import { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "../database";
import { IContact } from "../models/contact.model";

export default class ContactRepository {
   static async create({ userID, personID }: { userID: string; personID: string }) {
      const conversation_id = [userID, personID].map(String).sort().join("-");
      const [result] = await db.execute<ResultSetHeader>(
         `INSERT INTO contacts (user_id, person_id, conversation_id)
          VALUES (?, ?, ?)`,
         [userID, personID, conversation_id],
      );
      return result;
   }

   static async deleteByChatID({ userID, personID }: { userID: string; personID: string }) {
      const [result] = await db.execute<ResultSetHeader>(
         `DELETE FROM contacts
       WHERE user_id = ?
       AND person_id = ?`,
         [userID, personID],
      );

      return result;
   }

   static async getContacts({ userID }: { userID: string }): Promise<IContact[]> {
      const [rows] = await db.execute<RowDataPacket[]>(
         `SELECT
            c.id,
            c.person_id,
            c.conversation_id,

            u.id AS user_id,
            u.first_name,
            u.last_name,
            u.email,
            u.last_seen

         FROM contacts c

         INNER JOIN users u
            ON u.id = c.person_id

         WHERE c.user_id = ?

         ORDER BY c.created_at DESC`,
         [userID],
      );

      return rows as IContact[];
   }

   static async getContactConversation({ userID, conversation_id }: { userID: string; conversation_id: string }): Promise<IContact | null> {
      const [rows] = await db.execute<RowDataPacket[]>(
         `SELECT
         c.id,
         c.user_id,
         c.person_id,
         c.conversation_id,

         u.first_name,
         u.last_name,
         u.email,
         u.last_seen

      FROM contacts c

      INNER JOIN users u
         ON u.id = c.person_id

      WHERE c.user_id = ?
         AND c.conversation_id = ?

      LIMIT 1`,
         [userID, conversation_id],
      );

      return (rows[0] as IContact) || null;
   }
}
