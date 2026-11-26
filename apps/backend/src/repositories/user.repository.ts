import { ResultSetHeader } from "mysql2";
import { db } from "../database";
import { IUser } from "../models/user.model";

export default class UserRepository {
   static async create({ email, password, first_name, last_name }: { email: string; password: string; first_name: string; last_name: string }) {
      const [result] = await db.execute(
         `INSERT INTO users (email, password, first_name, last_name)
         VALUES (?, ?, ?, ?)`,
         [email, password, first_name, last_name],
      );
      const insertResult = result as ResultSetHeader;
      return {
         id: insertResult.insertId,
         email,
      };
   }

   static async findByEmail({ email }: { email: string }) {
      const [rows] = await db.execute(`SELECT * FROM users WHERE email = ? LIMIT 1`, [email]);
      const users = rows as IUser[];
      return users[0] ?? null;
   }

   static async findById({ id }: { id: string }) {
      const [rows] = await db.execute(
         `SELECT id, email, last_seen, created_at, first_name, last_name, updated_at
         FROM users
         WHERE id = ?
         LIMIT 1`,
         [id],
      );
      const users = rows as IUser[];
      return users[0] ?? null;
   }

   static async search({ userID, searchKey }: { userID: string; searchKey: string }) {
      const search = `%${searchKey.trim()}%`;

      const [rows] = await db.execute(
         `SELECT id, email, first_name, last_name
       FROM users
       WHERE id <> ?
       AND CONCAT(
          COALESCE(first_name, ''),
          ' ',
          COALESCE(last_name, ''),
          ' ',
          COALESCE(email, '')
       ) LIKE ?
       LIMIT 20`,
         [userID, search],
      );
      return rows;
   }

   static async updateProfile({ id, first_name, last_name }: { id: string; first_name?: string; last_name?: string }) {
      const fields: string[] = [];
      const values: (string | number)[] = [];

      if (first_name !== undefined) {
         fields.push("first_name = ?");
         values.push(first_name);
      }

      if (last_name !== undefined) {
         fields.push("last_name = ?");
         values.push(last_name);
      }

      if (!fields.length) return null;

      const [result] = await db.execute<ResultSetHeader>(`UPDATE users SET ${fields.join(", ")} WHERE id = ?`, [...values, id]);

      if (result.affectedRows === 0) return null;

      return this.findById({ id });
   }
}
