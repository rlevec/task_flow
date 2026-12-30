import crypto from "crypto";

import type { FormConfig, FormField } from "../types";

const activationCodeField: FormField = {
  id: crypto.randomUUID(),
  order: 1,
  frontendSlug: "resetCode",
  label: "Activation Code",
  placeholder: "Enter the 6-digit code...",
  name: "resetCode",
  type: "number",
  min: 6,
  max: 6,
  validator: "^\\d{6}$",
  validationMessage: "Reset code must be 6 digits.",
  requiredMessage: "Reset code is required!",
  required: true,
};

const passwordField: FormField = {
  id: crypto.randomUUID(),
  order: 2,
  isPassword: true,
  frontendSlug: "password",
  placeholder: "Enter your password...",
  name: "password",
  type: "password",
  validator: "^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d@$!%*#?&]{8,}$",
  validationMessage:
    "Password must be at least 8 characters long and contain at least one letter and one number.",
  requiredMessage: "Password is required!",
  required: true,
  separateValidators: [
    {
      regex: "^.{8,100}$",
      message: "8 to 100 chars",
    },
    {
      regex: "[A-Z]",
      message: "Uppercase letter",
    },
    {
      regex: "[a-z]",
      message: "Lowercase letter",
    },
    {
      regex: "\\d",
      message: "Number",
    },
    {
      regex: "[@$!%*#?&]",
      message: "Special char",
    },
    {
      regex: "^[A-Za-z\\d@$!%*#?&]+$",
      message: "Valid characters only",
    },
  ],
  validationPills: true,
};

export const resetPasswordFormdata: FormConfig = {
  header: "Reset Your Password",
  description: "Enter your new password below to reset your account.",
  button: "Reset Password",
  fields: [activationCodeField, passwordField],
  links: [
    {
      id: 1,
      frontendSlug: "login",
      label: "Remembered your password?",
      labelWithLink: "Log In",
      route: "/auth/login",
    },
    {
      id: 2,
      frontendSlug: "register",
      label: "Don't have an account?",
      labelWithLink: "Register",
      route: "/auth/registration",
    },
  ],
};
