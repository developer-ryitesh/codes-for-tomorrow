import { createPool } from "mysql2/promise";
import "dotenv/config";

const db = createPool({
   host: process.env.DB_HOST,
   user: process.env.DB_USER,
   password: process.env.DB_PASSWORD,
   database: process.env.DB_NAME,
   waitForConnections: true,
   connectionLimit: 10,
   queueLimit: 0,
});

db.getConnection()
   .then((connection) => {
      console.log("Mysql connected successfully");
      connection.release();
   })
   .catch((error: Error) => {
      console.error("Mysql connection failed:", error.message);
      process.exit(1);
   });

export { db };
