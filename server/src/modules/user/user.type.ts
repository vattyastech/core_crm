import userSchema from "./user.schema.js";
import {z} from 'zod';
import type {HydratedDocument,InferSchemaType} from 'mongoose';
import {RefreshToken,loginSchema,registerSchema,updateSchema} from "./user.validation.js"


export type User= InferSchemaType<typeof userSchema>
export type UserDocuments= HydratedDocument<User>

export  type RegisterInput= z.infer<typeof registerSchema>;
export type LoginInput= z.infer<typeof loginSchema>;
export type UpdateInput= z.infer<typeof updateSchema>;
export type RefreshTokenInput= z.infer<typeof RefreshToken>;