import { z } from "zod";

export const changeEmailSchema = z.object({
  newEmail: z
    .email({ message: "Please enter a valid email address." })
    .min(1, { message: "Email is required!" })
    .max(100, { message: "Email must be at most 100 characters." }),

  password: z
    .string({ message: "Password is required!" })
    .min(1, { message: "Password is required!" })
    .min(8, { message: "8 to 100 chars" })
    .max(100, { message: "8 to 100 chars" })
    .regex(/[A-Z]/, { message: "Uppercase letter" })
    .regex(/[a-z]/, { message: "Lowercase letter" })
    .regex(/\d/, { message: "Number" })
    .regex(/[@$!%*#?&]/, { message: "Special char" })
    .regex(/^[A-Za-z\d@$!%*#?&]+$/, { message: "Valid characters only" }),
});

export const changePasswordSchema = z.object({
  password: z
    .string({ message: "Password is required!" })
    .min(1, { message: "Password is required!" })
    .min(8, { message: "8 to 100 chars" })
    .max(100, { message: "8 to 100 chars" })
    .regex(/[A-Z]/, { message: "Uppercase letter" })
    .regex(/[a-z]/, { message: "Lowercase letter" })
    .regex(/\d/, { message: "Number" })
    .regex(/[@$!%*#?&]/, { message: "Special char" })
    .regex(/^[A-Za-z\d@$!%*#?&]+$/, { message: "Valid characters only" }),

  newPassword: z
    .string({ message: "Password is required!" })
    .min(1, { message: "Password is required!" })
    .min(8, { message: "8 to 100 chars" })
    .max(100, { message: "8 to 100 chars" })
    .regex(/[A-Z]/, { message: "Uppercase letter" })
    .regex(/[a-z]/, { message: "Lowercase letter" })
    .regex(/\d/, { message: "Number" })
    .regex(/[@$!%*#?&]/, { message: "Special char" })
    .regex(/^[A-Za-z\d@$!%*#?&]+$/, { message: "Valid characters only" }),
});

export const accountActivationSchema = z.object({
  token: z.string().min(1, { message: "Activation token is required!" }),
  activationCode: z
    .string({ message: "Activation code is required!" })
    .min(1, { message: "Activation code is required!" })
    .regex(/^\d{6}$/, { message: "Activation code must be 6 digits." }),
});

export const forgotPasswordSchema = z.object({
  email: z
    .email({ message: "Please enter a valid email address." })
    .min(1, { message: "Email is required!" }),
});

export const loginSchema = z.object({
  email: z
    .email({ message: "Please enter a valid email address." })
    .min(1, { message: "Email is required!" }),

  password: z
    .string({ message: "Password is required!" })
    .min(1, { message: "Password is required!" })
    .max(100, { message: "Password must be at most 100 characters." }),
});

export const registrationSchema = z.object({
  email: z
    .email({ message: "Please enter a valid email address." })
    .min(1, { message: "Email is required!" })
    .max(100, { message: "Email must be at most 100 characters." }),

  password: z
    .string({ message: "Password is required!" })
    .min(1, { message: "Password is required!" })
    .min(8, { message: "8 to 100 chars" })
    .max(100, { message: "8 to 100 chars" })
    .regex(/[A-Z]/, { message: "Uppercase letter" })
    .regex(/[a-z]/, { message: "Lowercase letter" })
    .regex(/\d/, { message: "Number" })
    .regex(/[@$!%*#?&]/, { message: "Special char" })
    .regex(/^[A-Za-z\d@$!%*#?&]+$/, { message: "Valid characters only" }),

  terms: z
    .boolean({ message: "You must accept the terms and conditions." })
    .refine((val) => val === true, {
      message: "You must accept the terms and conditions.",
    }),
});

export const resendActivationSchema = z.object({
  email: z
    .email({ message: "Please enter a valid email address." })
    .min(1, { message: "Email is required!" }),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, { message: "Reset token is required!" }),
  resetCode: z
    .string({ message: "Reset code is required!" })
    .min(1, { message: "Reset code is required!" })
    .regex(/^\d{6}$/, { message: "Reset code must be 6 digits." }),

  password: z
    .string({ message: "Password is required!" })
    .min(1, { message: "Password is required!" })
    .min(8, { message: "8 to 100 chars" })
    .max(100, { message: "8 to 100 chars" })
    .regex(/[A-Z]/, { message: "Uppercase letter" })
    .regex(/[a-z]/, { message: "Lowercase letter" })
    .regex(/\d/, { message: "Number" })
    .regex(/[@$!%*#?&]/, { message: "Special char" })
    .regex(/^[A-Za-z\d@$!%*#?&]+$/, { message: "Valid characters only" }),
});
