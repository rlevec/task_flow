import crypto from "crypto";

import type { FormConfig, FormField } from "../types";

const emailField: FormField = {
  id: crypto.randomUUID(),
  order: 1,
  frontendSlug: "email",
  placeholder: "Enter your email address...",
  name: "email",
  type: "email",
  validator:
    '^(([^<>()\\[\\]\\\\.,;:\\s@"]+(\\.[^<>()\\[\\]\\\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
  validationMessage: "Please enter a valid email address.",
  requiredMessage: "Email is required!",
  required: true,
  inputType: "text",
  isPassword: false,
};

export const forgotPasswordFormdata: FormConfig = {
  header: "Forgot Your Password?",
  description:
    "Enter your email address and we 'll send you a link to reset your password.",
  button: "Send Reset Link",
  fields: [emailField],
  links: [
    {
      id: 1,
      frontendSlug: "register",
      label: "Don't have an account?",
      labelWithLink: "Register",
      route: "/auth/registration",
    },
    {
      id: 2,
      frontendSlug: "login",
      label: "Remembered your password?",
      labelWithLink: "Log In",
      route: "/auth/login",
    },
  ],
};
