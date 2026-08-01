import { z } from "zod";

export const signupSchema = z.object({
    body: z.object({
        fullName: z
        .string()
        .min(3, "Full name must be at least 3 characters")
        .max(20),
    email: z
        .email("Invalid email address")
        .toLowerCase(),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(20),

    phone: z
        .string()
        .regex(/^[0-9]{10}$/, "Phone number must contain exactly 10 digits")
    })
})

export const loginSchema = z.object({
    body: z.object({
        email: z.string().email().toLowerCase(),
    password: z.string().min(8)
    })
})