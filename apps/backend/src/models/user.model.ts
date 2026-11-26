export interface IUser {
   id: string;
   first_name: string | null;
   last_name: string | null;
   email: string;
   password: string;
   last_seen?: Date | null;
   created_at?: Date;
   updated_at?: Date;
}
