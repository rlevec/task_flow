import crypto from "crypto";

import type { FormConfig, FormField } from "../types";

const emailField: FormField = {
  id: crypto.randomUUID(),
  order: 1,
  placeholder: "Enter your email address...",
  name: "email",
  type: "email",
  validator:
    '^(([^<>()\\[\\]\\\\.,;:\\s@"]+(\\.[^<>()\\[\\]\\\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
  validationMessage: "Please enter a valid email address.",
  requiredMessage: "Email is required!",
  required: true,
  isPassword: false,
};

const passwordField: FormField = {
  id: crypto.randomUUID(),
  order: 2,
  isPassword: true,
  placeholder: "Create a password...",
  name: "password",
  type: "password",
  validator:
    "^(?=.*[A-Z])(?=.*[a-z])(?=.*\\d)(?=.*[@$!%*#?&])[A-Za-z\\d@$!%*#?&]{8,100}$",
  validationMessage:
    "Use 8 to 100 characters with uppercase and lowercase letters, a number, and a special character.",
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

const termsField: FormField = {
  id: crypto.randomUUID(),
  order: 4,
  labels: [
    {
      value: "I agree to the",
    },
    {
      value: "Terms of Service",
      isLink: true,
      url: "/terms",
    },
    {
      value: "and",
    },
    {
      value: "Privacy Policy",
      isLink: true,
      url: "/privacy",
    },
  ],
  name: "terms",
  type: "checkbox",
  validator: "",
  requiredMessage: "You must agree in order to continue.",
  required: true,
};

export const registrationFormData: FormConfig = {
  header: "Create Your Account",
  description: "Fill in your details below to get started.",
  button: "Create Account",
  fields: [emailField, passwordField, termsField],
  links: [
    {
      id: 1,
      frontendSlug: "login",
      label: "Already have an account?",
      labelWithLink: "Log In",
      route: "/auth/login",
    },
    {
      id: 2,
      frontendSlug: "resend-code",
      label: "Didn't receive activation code?",
      labelWithLink: "Resend it",
      route: "/auth/resend-activation",
    },
  ],
};
