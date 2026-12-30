import crypto from "crypto";

import type { FormConfig, FormField } from "../types";

const emailField: FormField = {
  id: crypto.randomUUID(),
  order: 3,
  frontendSlug: "email",
  placeholder: "Enter your new email address...",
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
  inputType: "text",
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

export const changeEmailFormData: FormConfig = {
  header: "Change Your Email",
  description:
    "Update your email below. Make sure it meets the required format.",
  button: "Update Email",
  fields: [emailField, passwordField],
  links: [
    {
      id: 1,
      frontendSlug: "platform",
      label: "Want to do this later?",
      labelWithLink: "Back to platform",
      route: "/",
    },
  ],
};
