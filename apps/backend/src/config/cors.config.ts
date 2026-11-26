import { CorsOptions } from "cors";

export const corsOptions: CorsOptions = {
   origin: ["http://localhost:3000", "http://1.localhost:3000", "http://2.localhost:3000"],
   credentials: true,
   methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
};
