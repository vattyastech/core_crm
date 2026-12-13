import dotenv from 'dotenv';
dotenv.config();
import {z} from 'zod';

 const envSchema= z.object({
    PORT: z.coerce.number().default(2500),
    MONGO_URI: z.string().min(1),
    ACCESS_TOKEN:z.string().min(32),
    REFRESH_TOKEN:z.string().min(32)

})
export const config= envSchema.parse(process.env);
