import {z} from 'zod';
export const userSchema= z.object({
    name:z.string().min(3).max(20),
    email: z.string().email(),
    phone: z.string().max(10),
    password: z.string().min(8),
    role: z.enum(["Admin","User"]),
    dob: z.coerce.date().optional(),
});

export const RefreshToken= z.object({
    Refresh_Token: z.string().min(1),
});

// for ragister valigation 

export  const registerSchema= userSchema;

// for login validation
export const loginSchema= userSchema.pick({email:true, password:true});

// for update  validation
export const updateSchema= userSchema.pick({
    phone:true, dob:true, name:true
});

