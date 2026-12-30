import crypto from "crypto";

import type { FormConfig, FormField } from "../types";

const emailField: FormField = {
  id: crypto.randomUUID(),
  order: 1,
  frontendSlug: "email",
  label: "Email Address",
  placeholder: "Enter your email address...",
  name: "email",
  type: "email",
  validator:
    '^(([^<>()\\[\\]\\\\.,;:\\s@"]+(\\.[^<>()\\[\\]\\\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
  validationMessage: "Please enter a valid email address.",
  requiredMessage: "Email is required!",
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
  validator: "",
  validationMessage: "Please enter your password.",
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

export const loginFormData: FormConfig = {
  header: "Log In to Your Account",
  description: "Enter your credentials to access your account.",
  button: "Log In",
  fields: [emailField, passwordField],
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
      frontendSlug: "resend-code",
      label: "Didn't receive activation code?",
      labelWithLink: "Resend it",
      route: "/auth/resend-activation",
    },
    {
      id: 3,
      frontendSlug: "forgot-password",
      label: "Forgot your password?",
      labelWithLink: "Reset it",
      route: "/auth/forgot-password",
    },
  ],
};
